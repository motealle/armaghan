<?php
namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\AdminAuthState;
use App\Models\User;
use App\Services\GoogleCustomerIdentityService;
use App\Services\GoogleAdminIdentityService;
use Illuminate\Support\Facades\Auth;
use App\Support\CustomerSession;
use Illuminate\Http\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Illuminate\Http\Request;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\InvalidStateException;
use Throwable;

class GoogleCustomerAuthController extends Controller
{
    private const RECOVERY_KEY = 'armaghan.google.owner_recovery';
    private const RECOVERY_URL = 'https://armaghantrading.com/backend/account/recovery';
    private const RETURN_KEY = 'armaghan.google.return_path';

    public function status(): JsonResponse
    {
        return response()->json(['enabled' => $this->configured()])
            ->header('Cache-Control', 'no-store');
    }

    public function recovery(): \Illuminate\Http\Response
    {
        return response()->view('owner-recovery', ['enabled' => $this->configured()])
            ->header('Cache-Control', 'no-store, private')->header('Referrer-Policy', 'no-referrer');
    }

    public function redirect(Request $request): RedirectResponse
    {
        abort_unless($this->configured(), 503, 'Google sign-in is not configured yet.');
        $path = $request->query('return_path', '/');
        abort_unless(is_string($path) && preg_match('#^/(?:t/(?:0[1-9]|[1-9][0-9]*)/)?$#D', $path), 422);
        $request->session()->put(self::RETURN_KEY, $path);
        $request->session()->forget(self::RECOVERY_KEY);
        $provider = Socialite::driver('google')->scopes(['openid', 'email', 'profile']);
        if ($request->boolean('recover_owner')) {
            $request->session()->put(self::RECOVERY_KEY, true);
            $request->session()->forget(['armaghan.password_setup_user_id', 'armaghan.password_setup_until']);
            $provider->with(['prompt' => 'select_account', 'login_hint' => config('owner-access.primary_owner_email')]);
        }
        return $provider->redirect();
    }

    public function callback(Request $request, GoogleCustomerIdentityService $identities): RedirectResponse
    {
        $recovery = $request->session()->pull(self::RECOVERY_KEY, false) === true;
        $path = $request->session()->pull(self::RETURN_KEY, '/');
        if (! is_string($path) || ! preg_match('#^/(?:t/(?:0[1-9]|[1-9][0-9]*)/)?$#D', $path)) {
            $path = '/';
        }
        if (! $this->configured() || $request->has('error')) {
            $request->session()->forget('state');
            return $recovery ? redirect()->away(self::RECOVERY_URL.'?failed=1') : $this->frontendReturn($path, true);
        }
        try {
            // Stateful Socialite validates the one-use session state. Never use stateless().
            $identity = Socialite::driver('google')->user();
            if ($recovery) {
                // Recovery is for the existing verified owner only; never provision or switch to a different Google user.
                $email = config('owner-access.primary_owner_email');
                $admin = User::query()->whereRaw('lower(email) = ?', [$email])->first();
                if (strtolower(trim((string) $identity->getEmail())) !== $email
                    || ! in_array($identity->getRaw()['email_verified'] ?? null, [true, 'true'], true)
                    || ! preg_match('/^[A-Za-z0-9_-]{1,255}$/D', (string) $identity->getId())
                    || ! $admin?->isPrimaryOwner()) {
                    return redirect()->away(self::RECOVERY_URL.'?failed=1');
                }
            } else {
                $admin = app(GoogleAdminIdentityService::class)->resolve($identity);
            }
            if ($admin) {
                // Complete fallible application bookkeeping before creating an authenticated session.
                $setup = $recovery || ! AdminAuthState::query()->where('user_id', $admin->id)->whereNotNull('password_configured_at')->exists();
                ActivityLog::create(['action' => 'admin.google.signed_in', 'subject_type' => User::class, 'subject_id' => $admin->id]);
                Auth::guard('web')->login($admin, ! $recovery);
                $request->session()->forget([CustomerSession::KEY, 'password_hash_web', 'armaghan.advanced_admin.user_id', 'armaghan.advanced_admin.until']);
                $request->session()->regenerate(true);
                if ($setup) {
                    $request->session()->put('armaghan.password_setup_user_id', $admin->id);
                    $request->session()->put('armaghan.password_setup_until', now()->addMinutes(10)->timestamp);
                    return redirect()->away('https://armaghantrading.com/backend/account/security');
                }
                $request->session()->forget(['armaghan.password_setup_user_id', 'armaghan.password_setup_until']);
                return $this->frontendAdminReturn($path);
            }
            $customer = $identities->resolve($identity, CustomerSession::current($request));
            ActivityLog::create([
                'customer_id' => $customer->id,
                'action' => 'customer.google.signed_in',
                'subject_type' => get_class($customer),
                'subject_id' => $customer->id,
            ]);
            CustomerSession::login($request, $customer);
            $request->session()->put('armaghan.password_setup_user_id', $customer->user_id);
            $request->session()->put('armaghan.password_setup_until', now()->addMinutes(10)->timestamp);
        } catch (InvalidStateException) {
            $request->session()->forget('state');
            return $recovery ? redirect()->away(self::RECOVERY_URL.'?failed=1') : $this->frontendReturn($path, true, true);
        } catch (Throwable) {
            // Do not log provider tokens, authorization codes or identity payloads.
            $request->session()->forget('state');
            return $recovery ? redirect()->away(self::RECOVERY_URL.'?failed=1') : $this->frontendReturn($path, true);
        }
        return $this->frontendReturn($path);
    }

    private function frontendAdminReturn(string $path): RedirectResponse
    {
        return redirect()->away('https://armaghantrading.com'.$path.'#/admin');
    }

    private function frontendReturn(string $path, bool $failed = false, bool $expired = false): RedirectResponse
    {
        // Laravel's URL root includes /backend in production. Frontend paths
        // must resolve at the fixed site origin, after the return-path allowlist.
        return redirect()->away('https://armaghantrading.com'.$path.'#/tracking'
            .($failed ? '?auth_error=google'.($expired ? '&auth_reason=expired' : '') : ''));
    }

    private function configured(): bool
    {
        return (bool) config('services.google.enabled')
            && is_string(config('services.google.client_id')) && config('services.google.client_id') !== ''
            && is_string(config('services.google.client_secret')) && config('services.google.client_secret') !== ''
            && config('services.google.redirect') === 'https://armaghantrading.com/backend/auth/google/callback';
    }
}
