<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>بازیابی رمز مدیر ارمغان</title>
<style>body{margin:0;background:#f6f7fb;color:#182333;font-family:Tahoma,sans-serif;line-height:1.9}main{max-width:440px;margin:6vh auto;padding:24px;background:white;border:1px solid #dce3eb;border-radius:20px}h1{font-size:23px}a{display:inline-block;margin:8px 0;padding:10px 16px;border-radius:10px;background:#0714a8;color:white;text-decoration:none}.back{background:#e8f4ef;color:#17634c}.error{color:#a51135}@media(max-width:500px){main{margin:20px 12px}}</style>
</head>
<body><main>
<h1>بازیابی رمز مدیر ارمغان</h1>
<p>حساب گوگلِ مالک ارمغان را انتخاب کنید. پس از تأیید گوگل می‌توانید رمز تازه‌ای برای ورود به ارمغان تعیین کنید.</p>
@if(request()->query('failed') === '1')<p role="alert" class="error">تأیید حساب کامل نشد. دوباره تلاش کنید و حساب گوگلِ مالک را انتخاب کنید. اگر از قبل وارد مدیریت بوده‌اید، این خطا نشست قبلی را نمی‌بندد.</p>@endif
@if($enabled)
<a href="https://armaghantrading.com/backend/auth/google/redirect?recover_owner=1">تأیید حساب مالک با گوگل</a>
@else
<p role="alert" class="error">تأیید با گوگل فعلاً در دسترس نیست.</p>
@endif
<a class="back" href="https://armaghantrading.com/#/admin">بازگشت به مدیریت</a>
</main></body></html>
