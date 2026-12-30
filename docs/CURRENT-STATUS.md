## Account password controls

PR46 (dba02debcfeaa34617d4d6fe9cba6f5125e33457) deployed. Technical administrators can set passwords for ordinary customer accounts; only the verified primary owner can set other administrators' passwords. The primary owner's own row links to the existing protected self-service change/recovery flow. Password updates enforce the latest row revision, revoke prior sessions and customer direct links, and audit actor and target without writing credentials. No actual password changed during validation.

Frontend 52730964283, backend 52730964333 and browser 52730964326 passed. Backend deployment 52731327000 and frontend/root 52731327018 passed. Live root with fresh URL loads index-DrxVRBbA.js; server bytes match local tested build. No dependency or schema changes.

## Owner password recovery

PR45 (c75696348fb7683a7039d2ff4008c7fcbbf47b55) deployed. /backend/account/recovery confirmed live (200, private/no-store), and its Google request confirmed 302 to accounts.google.com with account picker and state. Only the existing verified owner can recover via this flow. Grant expires in ten minutes, binds to user, and is consumed at password change. Normal admin password changes require the current password or fresh provider proof. Admin resets revoke database sessions and rotate remember token. No live credentials used, no owner password altered by agent. An old admin session can remain active after a rejected new Google attempt; the frontend explains the distinction.

Frontend 52728196159, browser acceptance 52728196164, backend 52728196324 passed. Existing dependency security check initially flagged 30 packages; targeted Composer resolution under PHP 8.3, same constraints and content hash, refreshed 39 including the synchronized Filament family; no audit bypass or migration change. Backend guarded release 52728561718 and Test29/root frontend release 52728561609 passed. Ranked decision is in BACKLOG.

## Mobile sign-in — 2026-12-30

PR44 merged as b7c4cdcf4af9c9ac32a37e7fb4b2d9ef8d76a93b. One sign-in field accepts mobile, username or email; DOM form values preserve silently autofilled login and literal password. Country code only appears for local phone-like input, with explicit numeric username option. Connection/session failures are separate from credential rejection. Signup and backend auth policies unchanged. No real credentials used; the state of the reported account remains unverified.

106 frontend tests/build, PR checks 52725072742 and 52725072705 (Chromium mobile/tablet/desktop, synthetic credentials) passed. FTP 52725447411 Test29 and root jobs passed; root observed loading index-sPOHrqTx.js. Frozen versions untouched. Ranked options and risk analysis in BACKLOG.

## Connected order tracking and customer view — verified production release 2026-11-01

PR43 https://github.com/motealle/armaghan/pull/43 merged. Final source156c4c5939cb419e45b7594ace0e4bbd6b68247b; squash/main runtime09d16a2aa930560f16d0c39f3bc1ce9276e64137; treee8a61fd943d4920812ace965c6ecd89378c3f17f. Supersedes pending notes.

Customer screenshots already showed a registered reference, so existing orders must be found rather than recreated. Wizard now provides a prominent View my order progress link, filters by the exact reference across all pages and opens it automatically. Successful reference survives language changes and SPA return for the same actual customer and semantic choices; explicit Start over clears it. WhatsApp remains a separate conversation path. Customer section is My orders. Managers have Customer orders beside Register order, with protected server-side customer/reference filters; current numbered code searches normalize localized digits/case. Creating for a different selected customer refreshes the correct filter.

Every manager order has a44px View as customer button. Protected GET admin/orders/{order}/customer-view reuses the actual customer projection; private notes, draft quotes, private files, internal customer identity and revisions are excluded. Customer-visible documents reuse manager-authorized downloads; no session switching, impersonation, password or Magic Link. Same Vue customer progress/confirmation/quote/file components render real customer details and preview; no edit forms there. Reopening/error clears previous content; close restores focus; logout/unmount invalidates late replies. Order/payment/revision/owner protections remain unchanged. No actual customer/order/payment or screenshot-order mutation was performed.

Validation: local type-check/build105tests/27files and focused wizard/picker/table5tests PASS; frozen01–28, auth/editor and root/FTP guards PASS. Final PR Frontend41321295109/job124891895675, Backend41321295101/job124891895640 and Browser41321295097/job124891895813 PASS. Backend135tests/1308assertions, clean locked dependency audit. New real isolated tests prove customer projection equality, stable manager/coexisting customer sessions, no preview writes, guest/customer-role/inactive-admin/protected-owner rejection, old-reference retrieval beyond page1, cross-customer filter rejection, draft-quote/private-file exclusion and public document links. Chromium375/768/1280 covers actual manager/customer/wizard components, selected phone account, existing-customer orders, public-stage save, read-only preview/private-note exclusion/error reset, prominent CTA, no duplicate creation after language changes/SPA return, and reference auto-expansion. Existing media/spec/order/login/video checks and139isolated image assertions also PASS. Reviewed settled mobile preview and wizard screenshots; test fixture now resolves assets from root and disables animations for capture. These are synthetic browser/isolated backend records, not an authenticated inspection of the screenshot's private order or a physical customer handset.

Main publication PASS: Backend CI41321516416; Code Deploy41321516418/job124892606533 (81tests/868assertions, snapshot created, dependency/migration drift false, activated, public health/admin/catalog200 and helper cleanup PASS); FTP41321516448, QA124892617563, Test29deploy124892810789, guarded root124893690268. No schema/dependency change; /vids and frozen01–28 untouched. Root revision2026-11-01-order-customer-view. Independent root200 selects index-BEB2srKa.js under/t/29; all6selected JS/CSS assets200 and SHA256-identical to local tested build; guest admin order list401. Nonexistent preview ID0 returns404 through binding, not evidence of access to a real record.

Usage: manager → Customers → Customer orders → open the existing reference → View as customer → Close to return without changing login. Register order stays separate. Global order search also accepts an existing tracking reference. Customer → register wizard request once → blue View my order progress → current stage/history in their own account. No need to know the customer's password or recreate an already registered request. See docs/ORDER-CUSTOMER-VIEW-20261101.md.

## Home placement and order guidance — verified production release 2026-11-01

PR42 https://github.com/motealle/armaghan/pull/42 merged. Final source61710bc52f24ba4505f1ac4797184e5c31fcf767; squash/main runtime6fdb1a4c5673fba5c8730eed1c2051f394a185a9; source tree8a43301971be4847267abfa3f359aa13ace4b5c6. Supersedes the pending entry.

Why Armaghan is the last Home content section, after all three category banners and the optional product grid, before the existing footer. Existing visibility/text controls retained. Manager Customers now offers Register order on each active row, opening the existing form with that exact customer ID selected. Picker shows mobile/#ID, normalizes localized digits and national/international phone formatting, paginates the server results, retains selection across pages, ignores stale responses, and warns when a record has no sign-in account (use the existing Create sign-in account action on that same record). Four-language guidance distinguishes account creation from orders, manager editing from customer viewing, public current stage from private notes, and real invoice/deposit confirmation prerequisites. New orders open immediately; stage controls precede the long financial forms; saving resets the action/note visibility to safe defaults. Backend authorization, revisions, private-note filtering, payment prerequisites, data schema and dependencies unchanged. No real account/order/payment/customer data writes were performed.

Validation: local type-check/build105tests/27files PASS; focused picker/table3tests PASS; frozen01–28, Test29 auth/editor and root/FTP guards PASS. Final PR Frontend41307615167/job124851130894 and Browser41307615159/job124851130984 PASS. Real Chromium375/768/1280 checks actual Customers shortcut, selected ID/phone, localized search, creation/expand, shared stage/note save, customer read-only view, mobile overflow and final Home order in all4locales. Existing specification/order/login/video/media acceptance also PASS; eight image formats and139isolated Laravel assertions PASS. Reviewed final mobile manager/customer screenshots and desktop manager evidence. Synthetic API/browser fixtures are distinguished from authenticated production/physical customer handset acceptance. Initial browser failure exposed ambiguous select labels; explicit accessible labels and a visible phone-search field fixed it before publication.

FTP41307768014 PASS: QA124851619732, Test29deploy124851809530, guarded root124852763343. Root200 selects index-By4evtUv.js under /t/29/. Independent six-asset reads200 match the local validated build SHA256 byte-for-byte; guest /backend/api/admin/orders401. No backend deploy needed. Original /vids and frozen snapshots untouched. Root revision2026-11-01-home-order-guidance.

User flow: manager → Customers → find the existing phone account → Register order → verify phone/#ID → description → Register request. Open order → Change stage or Correct stage with reason → note → explicitly choose customer-visible note if needed → Save. Existing advanced stage/payment rules remain; do not fabricate approvals for a demo. Customer signs into their own linked account and sees current progress. Signup alone creates no order. Video research only: Cloudflare Stream and Bunny Stream accept public video URLs and transcode; no paid subscription, third-party transfer, source replacement or provider migration initiated. Existing optional Aparat settings remain available. See docs/HOME-ORDER-GUIDANCE-20261101.md.

## Simple entry and editable home showcase — verified release 2026-11-01

PR #41 https://github.com/motealle/armaghan/pull/41 ; final source7e005d9edb20d93f9adedcd9e44d1f0cacf79db8 ; merged release e9f528985f8061b757b862dc29a97b1ba3506732. Supersedes pending entries below.

Delivered: primary phone+password sign-in; phone-only signup without mandatory name/email/Latin username; optional local-letter/numeric usernames; customer passwords4+ characters including123456, with localized numeric PIN support and exact legacy password compatibility. Email/username alternative remains. Show/hide password, international/local IQ/IR formatting, generic failures, CSRF, hashing, protected admin roles and shared failed-account limits preserved. No unverified-phone linking to existing private CRM data. Customer password change/admin-created customer accounts use the same simple policy; administrator creation policy remains separate. Registration uses its own5/min budget after a real regression exposed generic-throttle collisions with ordinary session/logout calls. No login/account/password was changed in production by the agent.

Three clips immediately below Hero, always selectable as فارسی/العربية/کوردی in all four UI languages. Native controls, inline playback, preload=none, no autoplay; changing slides pauses/unmounts previous player. Defaults /vids/farsi.mp4,/vids/arabic.mp4,/vids/kordi.mp4. Source originals untouched. Independent read-only probes show206 partial reads, moov offset28 before media data, sizes128346189/128367751/128197164 respectively. Kurdish initial cache-header request412 was rechecked successfully with plain HEAD200 Accept-Ranges:bytes and range206. Thus these actual MP4s support progressive start without waiting for full downloads; no adaptive-transcoding claim is inferred. Optional per-clip HTTPS Aparat video URLs and explicit provider flags are editable; no Aparat URLs supplied for production, so local playback stays the default. Third-party frames load only on request, and a local-file fallback remains available.

Requested defaults: production items1(halls),4(equipment) OFF; export items3(model separation),4(size recognition),5(consignment codes),6(carton contents) OFF; trade all OFF except2(official company documents). Visibility is global and reversible; text/capacity is editable per chosen text language from direct Home pencil or registered visual targets. Existing HomeContentEditor offers explicit Save+Publish without competing autosave. Explicit false flags survive backend normalization; profile comparison ignores object-key ordering; publication success is shown only after actual publication. History/checksum conflict handling retained. Official documents use the ninth real protected HomeMedia target document.official, detail-resolution public delivery only after explicit channel publication, no fabricated document or guest empty-photo placeholder. Image editor requests close the parent sheet before opening the existing image manager.

Security/release adjustment: existing dependency audit found GHSA-mhf7-xp6r-6qrc and CVE-2026-45070. Read-only resolver41294560617 generated Composer lock with exactly livewire/livewire4.4.7→4.4.8 and symfony/mime7.4.19→7.4.22, unchanged content-hash and no other package drift. Temporary resolver removed. No schema/migration changes. Guarded additive dependency release used instead of code-only; production snapshot/rollback protections preserved.

Validation: local103tests/26files, type-check/build, immutable01–28, root/FTP and existing Test29 auth/editor contracts PASS. Final PR Frontend41294985992, Backend41294985978 (130tests/1242assertions and clean dependency audit), Browser/format41294985990 PASS. Real Chromium375/768/1280 verifies simple phone login/signup with123456, actual short H.264 MP4 decode/no preload/slide pause, all UI languages, exact flag defaults, published capacity text/visible flag reload, real document image rendering and safe Aparat/local fallback. Existing specification/order/media checks remain PASS; eight real image formats and139isolated backend assertions PASS. Reviewed375/1280 login, mobile video and desktop editor screenshots. Synthetic API browser fixtures and isolated Laravel persistence tests are distinguished from physical customer handset/authenticated production acceptance.

Main release workflows: Backend CI41295165691; Additive Deploy41295166040; FTP41295165782; Code-only41295165745 correctly skipped runtime deploy for dependency drift. Additive deploy job124814402017 PASS125tests/1193assertions, clean audit, activated with backup_created=true, dependency_changed=true, added_migrations=0; health/admin-login/products/catalog smoke200; temporary helper cleanup PASS. Live frontend verification follows.

User flow: refresh https://armaghantrading.com/ ; sign in with mobile/country code and existing password, or create an account with phone+chosen simple password. Existing username/email users use the explicit alternative. Manager Home “ویرایش ویدئو و جزئیات” → toggle requested features or edit capacity/text in selected language → “ذخیره و انتشار تغییرات”. Enter each Aparat URL and enable its provider toggle if desired. “ذخیره و بارگذاری عکس مدارک رسمی” opens the real photo manager; an actual document photo is still required from the owner. All three host videos remain reachable independently of display language.

Open limits: actual customer handset credentials/network retest unavailable; previous photo handset issue29 remains separate. Generated image was an illustrative concept using the exact selected reference, not evidence of production and not an official document.

Independent LIVE verification: root200 now references index-Caj9stk8.js with /t/29/ asset base. Four changed runtime assets return200 and match the local validated build byte-for-byte: [{"path":"assets/index-Caj9stk8.js","bytes":308004,"sha256":"057a900e2a5b6f70be86ac797b78c8e119f36778e26a6ddc25705c22b848bd53","verified":true},{"path":"assets/HomeView-CCv42CbC.js","bytes":28108,"sha256":"38123745a8898819618e9eba0eec16bdc8b9e5a09a633631f9c5e6242562096e","verified":true},{"path":"assets/HomeContentEditor-CsZeeMoz.js","bytes":10208,"sha256":"483093e7138071614578e35b4d5e049dbac4a4dad71fca26451a498d9b4d429c","verified":true},{"path":"assets/index-DndAL-S9.css","bytes":131331,"sha256":"fd191e447a1f8ceffd05ccfba61beb0dc43747bb178a6991b019c6259be823ed","verified":true}]. Guest /backend/api/admin/home-media401. FTP41295165782 PASS, Test29job124814545822 and rootjob124815038892 PASS. Backend CI41295165691 and guarded additive41295166040 PASS; code-only runtime deploy correctly skipped. Production video originals were not touched.

Security release adjustment (2026-11-01): dependency audit identified GHSA-mhf7-xp6r-6qrc and CVE-2026-45070 in the existing lock. Read-only resolver41294560617 used Composer to update exactly livewire/livewire4.4.7→4.4.8 and symfony/mime7.4.19→7.4.22; no other package or content-hash changed. No schema changes. Release must use guarded additive dependency lane with snapshot/rollback, not code-only deployment. Temporary resolver workflow removed. Registration throttle now has its own five-per-minute bucket so ordinary session/logout requests cannot exhaust signup. Visual profile comparison now ignores object-key order after server normalization.

## Simple customer entry and home showcase — 2026-11-01; release pending

Phone+simple-password login/signup, optional numeric/local username, direct three-language MP4 carousel below Hero, reversible capability detail flags/text, official-document photo and optional safe Aparat sources are implemented; tests/release pending. See docs/HOME-SIMPLIFICATION-20261101.md for policy, exact visibility defaults, read-only progressive-play probes and acceptance scope. Existing accounts/admin boundaries and frozen01–28 remain preserved; no schema/dependency drift or customer production writes.

## Connected inline product ordering — production closeout 2026-10-17

PR #40 https://github.com/motealle/armaghan/pull/40 ; final source b5d21d5a819ba51d8cf92bf5bfcfb4eb7d064a41 ; main release 096d175ac94734dc99f694481ca41aa988c13591.

Delivered the owner's connected icon strip: ArrowUpToLine (first), ArrowUp (one up), ArrowDown (one down), ArrowDownToLine (last), no visible text, translated titles/accessibility labels, boundary-disabled actions. Ordinary product management uses a pencil-only edit action beside the strip. On mobile, code, subcategory/status and actions fit together without horizontal scrolling; desktop keeps full table columns. Product cards show the strip at the lower photo edge; gallery dots sit above it and photo controls retain their own behavior. Dedicated draft-order panel uses the same four icons on each row. Products-page cards save directly. The existing optional Home recommended section uses canonical available-first/rank order and manager arrows when enabled; its default visibility is unchanged.

Direct table/card/Home moves save immediately through the same revision-checked whole-group server endpoint, independently for available/producible. A shared store blocks overlapping writes, applies ranks only after server success, preserves displayed order on failure and requires reload on conflict, refreshes table on explicit reload, and drops late replies after logout. Filtered/paginated views always submit the full group rather than a partial slice. Admin pagination now follows availability group/rank/code order. The separate draft panel still requires its explicit Save button. No schema/dependency changes, customer order writes, gallery edits, or frozen01–28 changes were performed by the agent.

Validation: frontend focused store/card/move checks PASS; type-check and required93tests/23files build PASS; frozen01–28, visual-editor/auth contracts and guarded root/FTP safety PASS. Final PR Frontend39035757729, Backend39035757735 (114tests/1138assertions; locked dependency audit clean) and Image format acceptance39035757757 PASS. Eight real upload formats and139isolated backend assertions remain PASS. Real Chromium at375/768/1280 exercises all four table actions, members outside page1, immediate persistence, full-group filtered moves, actual multi-photo card overlays without zoom/detail activation, conflict/reload, actual optional Home and logout/guest removal.375px table overflow assertion PASS. Reviewed final375px table/cards and1280px Home screenshots. First test-selector failure came from Persian rendered digits; canonical code selectors fixed it, with final acceptance passing. These are synthetic API browser fixtures plus isolated Laravel persistence tests, not a real customer handset or authenticated production mutation.

Main publication workflows: Backend CI39035885128; Backend Code Deploy39035885081; FTP Deploy39035885118. Live evidence follows below.

Usage: refresh https://armaghantrading.com/#/products and sign in as manager. Use the four connected arrows directly below a card photo or next to the pencil in the Products table. Each direct command saves automatically; first/last apply within the product's availability group. The separate “ترتیب نمایش محصولات” draft panel keeps its explicit Save flow. Customer photo handset issue29 remains separate/open; earlier multilingual inline specification editing is preserved.

The historical release-pending entry below is superseded by this verified closeout.

Live independent verification: all eight runtime assets returned HTTP200 and matched local SHA256 bytes; root200 selects index-BfGiYG1r.js under /t/29/. Guest product-order endpoint401. All three main workflows PASS; backend deploy job117405462928, Test29 job117405598418 and guarded root job117406017440 PASS. Main302956bytes SHA256a9f8cfb44836fbd139db809beea118b260871d17d2df8e9f3822124ed11f9a9c. Asset manifest: [{"path":"assets/index-BfGiYG1r.js","bytes":302956,"sha256":"a9f8cfb44836fbd139db809beea118b260871d17d2df8e9f3822124ed11f9a9c","verified":true},{"path":"assets/ProductGrid-C-XUfubw.js","bytes":32157,"sha256":"7872adb852e21fff160619217b6bc6540b62f2e133a3011465901652c81a799d","verified":true},{"path":"assets/ProductQuickOrderFeedback-7ME17UVi.js","bytes":5824,"sha256":"2976148ee25c24671f849e9d8a828db1e482300b79841f7b5dcb0ba735466a52","verified":true},{"path":"assets/BackendProductsPanel-DGq60lAv.js","bytes":26485,"sha256":"ddbcc3c34b95a151207108202c81739e40d1a249ea9e2667f96d9d66535c6247","verified":true},{"path":"assets/HomeView-CiDhAy2C.js","bytes":21716,"sha256":"68956fcf0b7b24b711d1d2b8802de149e01ea901f20d3c6897c48ccfeebef0f9","verified":true},{"path":"assets/index-Cn6rjx5Q.css","bytes":130762,"sha256":"b73bf92d8818efc360a749350062dfde177692d3c514f9c146f6a89e6e542889","verified":true},{"path":"assets/ProductQuickOrderFeedback-2bQ6Je28.css","bytes":758,"sha256":"cae3091015b2fa34553d58e9d5ee2176cbb4dc98ef57e192f3e093ed32d2ec9d","verified":true},{"path":"assets/BackendProductsPanel-M915Ok8O.css","bytes":560,"sha256":"56973a98bbcfda20b7d8d27fd4d2cb9b670002ce43374e43ab158b23c04e3b09","verified":true}]. No production ordering write was performed.

## Inline connected ordering controls — 2026-10-17; release pending

Owner requested compact connected four-icon controls directly in the ordinary management table and on visible product cards, plus a pencil-only edit action. Shared ArrowUpToLine/ArrowUp/ArrowDown/ArrowDownToLine buttons now replace long action text and appear at the bottom edge of card photography, with gallery dots raised above them. Same controls are available on every row of the dedicated draft-order panel. Actual optional Home recommended-products section now reads the canonical available-first/rank order and offers manager-only ordering controls when that existing section is enabled; its default visibility is preserved. Products-page cards expose ordering without opening another panel.

Table/card commands save immediately through the existing active-admin revision-checked complete-group endpoint. One shared store disables overlapping commands, applies canonical server ranks only after success, never reorders only the filtered/page slice, retains displayed order on failure, requires explicit reload after conflict, and invalidates late responses on logout. Table pagination now uses the same availability-group/rank/code ordering. Dedicated order panel still stages drafts until its explicit Save. No schema/dependency changes or production customer-data writes by the agent.

Verification: four new shared-store regressions plus existing move/card checks, type-check and required93-test/23-file frontend build PASS. Frozen01–28 and guarded root/FTP checks PASS. Real browser acceptance at375/768/1280 covers all four table commands including members beyond page1, direct card overlays, filtered full-group moves, conflict/reload, the actual Home component, and logout. Browser/deploy results and screenshot review are pending; no actual customer handset acceptance is implied.

## Product display ordering — verified production closeout 2026-10-17

PR #39: https://github.com/motealle/armaghan/pull/39 ; source f9b58722ed0cdcf163a781345b95ee86970cb687 ; squash/main release 07d473b3a131675490cc428c7397c0912e8896f7.

Delivered: real-manager-only “ترتیب نمایش محصولات” on Products, independent available/producible groups, Persian/Arabic-digit code jump, First/Up/Down/Last mobile controls, explicit server save, reload/conflict handling and unsaved-draft protection. Public catalog now carries server sort_order into public rank sorting; available remains first and favorite/share selection order is preserved. No schema/dependency changes, production ordering writes, or customer photo edits were performed by the agent.

Validation: focused frontend15 tests; type-check; required build86 tests/21 files; immutable01–28 and guarded publication contracts PASS. PR workflows: Frontend PR focused check39033063024; Backend CI39033063029 (114 tests/1136 assertions); Image format acceptance39033063057 (all eight real photo formats,139 backend assertions; real Chromium ordering375/768/1280 and existing specification-editor acceptance PASS). Ordering browser checks include code jump, draft/no-premature-save, save/reopen, actual catalog adapter rank ordering against shuffled response, group separation, conflict retention/reload and logout. Reviewed375px and1280px screenshots. These are synthetic browser/isolated backend checks, not physical customer handset or authenticated production-write acceptance.

Main release workflows: Backend CI39033357644; Backend Code Deploy39033357693; FTP Deploy39033357707. Final live verification recorded below.

Customer usage: refresh https://armaghantrading.com/#/products ; sign in as a real manager; “ترتیب نمایش محصولات” → “قابل‌تولید” (or “موجود”) → find product code → select row → “ابتدا” / “بالا” / “پایین” / “انتها” → “ذخیره ترتیب”. Changes are public after save, regardless of model age. Hidden/inactive products are excluded until public again.

Scope closeout: manual display-order request complete after verified release; customer’s actual handset photo issue29 remains separate and unverified. Earlier inline multilingual specification editor remains preserved. Historical “release pending” entry below is superseded by this closeout.

All three main release workflows PASS. Independent HTTP reads: root references index-Gs71ZvqN.js with /t/29/ base; main JS302876 bytes SHA256 ebc563aafc3b9a658aa6f91459fe27d81e4d64484305242c73c0d437742e23d2; ProductOrderPanel-Cr9MSfOb.js8219 bytes SHA2565f4ef0442330f89d6d0c7d503f4e3e34e05196ce43700215d1c55bb7df73823a; index-PvhR5HhS.css130657 bytes SHA256f37b216a768f4affe0ee1cdb6a8386ca05e9bebfb52f10c39551ba2dae6b7a23. All bytes match local validated build. Guest /backend/api/admin/product-order401; public catalog200 with sort_order on all five sampled products. No production order mutation was attempted. Backend deploy job117398230730 and root deploy job117398826969 PASS; frozen snapshots preserved.

## Manager-controlled product display order — 2026-10-17; release pending

Owner approved manual business-priority ordering after customer asked to place a valuable older producible model first and low-priority models last. Found existing admin sort_order saved on server but lost in public Product mapping; seeded/local merge order dominated cards. Add sortOrder mapping and stable rank/code sorting INSIDE availability groups, preserving available-first and combined made_to_order/unavailable producible group. Unranked fallback items keep stable order.

Selected UX: explicit authenticated-manager Product display order entry above the product grid; two availability groups, compact actual-thumbnail/code rows, exact Persian/Arabic-digit code jump, select a row to reveal First/Up/Down/Last, explicit Save order, unsaved-close confirmation, reload and conflict feedback. Global ordering avoids misleading partial-page/filter reorders. Both group drafts survive tab switches; successful group writes become the retry baseline.

New narrow active-admin-only GET/PUT order endpoint snapshots every active publicly visible member of each group, includes a group revision, and atomically accepts exactly a complete permutation. Reject missing/duplicate/foreign/inactive IDs, stale membership/status/order/name changes; only sort_order changes. No migration/dependency changes or production value/image changes by the agent. Existing legacy numeric ordering now affects public cards as well.

Focused tests cover real server persistence/reload/public ranks, group isolation, stale/invalid permutations, role boundaries, adapter/rank sorting and pure move operations. Real Chromium acceptance at375/768/1280px checks code jump, staged movement, save/reopen, actual public adapter order despite shuffled server array, conflict retention/reload and logout. Screenshots require review. Type-check/build, frozen01–28, guarded backend code and Test29/root publication remain gates. No actual manager production write or physical handset acceptance is inferred from synthetic acceptance.

## Inline multilingual specifications published and verified — 2026-10-17

- Delivered the requested same-sheet product-value editing: small authenticated-admin pencil below the header, original specification cards become text fields, globe + named language selector only in edit mode, current display language is the initial edit language, independent drafts, save/cancel and unsaved-close confirmation. Buyer negotiability does not lock out a manager. Floating Products launcher is hidden while details are open.
- PR37 merged927a8419a4306a039faadb5023b896913a5c8f8a: narrow revision/ownership-checked locale-value endpoint, one additive translation table preserving existing Persian value_text, separate fa/ar/en/ku values and public Persian fallback, legacy editor compatibility. A real browser regression found snapshot refresh could clear subsequent language drafts; fixed by comparing actual open/product-ID watch sources and tested against parent snapshot replacement.
- Live pre-closeout inspection found the exact customer product12011/subcategory12 has ZERO canonical definitions; its seven visible cards were local fallback metadata. PR38 mergede040d77ab0cb58764a401f8ecba82ac1da7348b8 closes that actual-data gap: only after a verified manager explicitly opens edit, initialize an EMPTY server category from the same visible/default fields and translated labels through the existing acknowledged/revision-protected schema endpoint. Existing definitions are never replaced; concurrent initialization reloads the winning definitions. Re-fetch the fresh product revision before value editing. This first-edit path uses existing protected server operations; no guest writes or production product-value edits were performed by the agent.
- Final PR38 frontend39029845232 and real-browser39029845252 PASS. At375px the actual Vue flow starts with no server definitions, creates seven category fields, edits locked/negotiable values, preserves Persian/English drafts and saves sequential fresh revisions;768/1280px verify existing definitions are not recreated. All sizes check public-language display, conflict draft retention, save blocking and logout. Representative375/1280 screenshots inspected;84frontend release checks/20files, type-check/build PASS. Five focused detail-editor unit regressions retained.
- Server PR37 final39029443129 and main39029554134 PASS111tests/1105assertions including four-language isolation, explicit clearing, legacy Persian preservation, public reload, atomic ownership validation, schema/revision conflict, invalid content and guest/customer/inactive-admin rejection. Dedicated actual image-format pipeline remains PASS139assertions, with no photo-policy regression.
- Additive deployment39029554114 PASS107tests/1072assertions; job117387111668 reports activated, backup_created=true, added_migrations=1, temporary helper cleanup PASS. Existing migrations/dependencies were not changed. Initial FTP39029554109 PASS; final follow-up FTP39029941406 PASS84checks, frozen01–28 protection, Test29job117388342382 and root117388750416. No frozen snapshot changes.
- Independent LIVE root200 selects /t/29/ index-Be1IGEWj.js; main299813bytes SHA2568ebd2f931ae18f4233d24bf5d4a42fc92cfdd60acb20c43cae369077475620df, ProductGrid-CfAvhISK.js31583bytes SHA256716af75a9dc12c61a04c5d755bf0c8a3b3b7a92e45b369ad336cd7dbacd93c8b and index-CCuPAIJ5.css130510bytes SHA2567091c0e3a99e3fa86ef15d39335df756f7cde7d3b66a0e0c096b13fc4038397e all return200 and exactly match the verified build. Live protected product read returns guest401.
- User flow: manager opens product details -> pencil -> select text language -> enter values -> Save. No automatic translation. Blank translations show explicitly marked Persian fallback. OPEN: actual manager handset login/first edit was not available; UI acceptance used synthetic API fixtures and persistence tests used isolated real Laravel/SQLite. Photo handset/network issue29 remains separate and open.
- Future acceptance MUST include an empty canonical taxonomy when visible cards come from local defaults; a pre-populated test schema alone misses the customer's actual starting state.

## Inline product specifications — 2026-10-17; release pending

Owner requests a small edit pencil beneath the detail-sheet close separator and direct entry of each product's actual specification values. Selected approach: retain the same sheet/card grid, authenticated active-admin-only edit mode, a globe + explicitly named text-language selector, independent four-language drafts, save/cancel and unsaved-close confirmation. Global language remains display language. Locked means non-negotiable to buyers, not uneditable by an authorized manager. Existing taxonomy labels/negotiability are not renamed globally from this per-product flow.

Existing value_text is Persian and had no translation storage. Added one create-only product_spec_translations table related to existing value rows; Persian bytes retained, no rewrite/backfill. Narrow revision-checked PATCH for one product/language updates only supplied values, validates subcategory ownership and preserves other languages, gallery and product identity. Legacy full editor continues editing Persian while retaining translations. Public/admin responses include values map; public language falls back visibly to Persian when absent. Inline saves update the catalog card's current canonical snapshot. Conflicts retain drafts and require explicit reload; partial-language successes become the retry baseline. No local-only persistence, automatic translation or credentials.

Verification gates: focused Vue and Laravel tests for active-admin access, locked-value editing, language isolation, stale revision/schema, ownership/atomicity, invalid content, legacy preservation, public reload, cancel and drafts. Dedicated real Chromium Vue flow at375/768/1280px covers input/language/save/public-read/conflict/logout with synthetic API fixtures; server tests independently exercise actual isolated persistence. Type-check/build, frozen01–28 guard, additive snapshot/migration release and Test29/root publication required. Physical manager handset acceptance is not implied by fixture success. Photo follow-up issue29 remains separate and open.

## Phone photo correction published and verified — 2026-10-17

- PR36 merged as 6f3ee5033933838bd61f5eb958739ff36d94ef97. Sources now retain complete independent bytes before resetting the product picker; all formats prepare previews immediately; retry uses retained sources/prepared outputs. Separate read/content/preview feedback in four languages; no server-validation or limit relaxation.
- Final PR frontend39025942589 PASS. Dedicated format acceptance39025942614 (job117376815839) PASS: eight actual disk-backed files selected through Chromium's real input with Persian filenames, selection cleared AFTER retention, readable canonical output and retained colored pixels; HEIC/HEIF fallback exercised. A6,601,074-byte2048x1536 PNG also passed input/reset/resize-to1920x1440/pixel checks. FakePNG and corruptHEIC rejected. Exact eight format outputs passed isolated Laravel product AND Home authenticated upload/persistence/public display:139assertions. Large PNG was browser-tested separately; no live manager upload was performed.
- FTP39026018375 PASS:79frontend checks/19files, type-check/build, all28frozen guards, Test29deploy117377173964 and guarded root117377533757. Root promotion and production guest authentication boundaries PASS. Runtime backend/dependencies/schema unchanged.
- Independent live root200 selects /t/29/ and index-IpvjkolK.js. Main296781bytes SHA2567347100f66c5f110f32f7f72c8241ddeaa5506114e11836fcb29b66a8c787aff; BackendProductEditor-jACQ_uuO.js18547bytes SHA256f99757c6c790d76b8fcf76cd5a0bda4c1089a7fc5fdd98dbd7e439b810b5b6c0. Both and heicDecoder-CA-P4sgb.js / heic-to-B9edJ3jv.js return200 with exact local verified-build digests.
- These results repair and verify the picker-source lifetime risk; they DO NOT prove it caused the missing customer's PNG/HEIC failures. Screenshots remain evidence of that handset's failure. Original photo bytes, actual handset/browser version and authenticated retest remain OPEN; issue29 remains open. Customer should refresh the site and reselect; request the original failed photo if the error recurs. No customer message was sent.

## Phone photo failure follow-up — 2026-10-17; release pending

Customer screenshots show PNG (~1.4MB) and HEIC (~1.9MB) with blank previews and the same content error. This supersedes the prior assertion that format capability was fully closed: synthetic in-memory fixture success did not cover phone file-provider lifetime. Exact original files and an authenticated customer handset remain unavailable; screenshots alone cannot prove the failing stage or whether that tab had the latest bundle. Live root still serves index-B4pF2943.js before this release.

Found and repaired an unsafe source lifetime: BackendProductEditor cleared input.value before reading provider-backed Files. It now copies ALL selected source bytes to memory before clearing the input or converting, validates complete byte length, retries failed arrayBuffer reads through FileReader, and retains detached sources for retry. Shared optimizer also snapshots Home inputs. All product formats prepare at selection and reuse prepared outputs at save. Failed previews show an explicit state; read failures and unsupported content have separate four-language messages. Existing format allowlist, size/ownership/auth/revision/server decode protections unchanged; frozen01–28 untouched.

Local 27 focused checks, type-check and production build PASS (79 existing release checks). Added regression invalidating the original provider on picker reset, full-read/no-slice retention, FileReader fallback, incomplete-read failure. Browser acceptance now uses a real file input for eight formats with Persian filenames, clears it AFTER retention, checks canonical bytes/dimensions/pixels, plus a >1.4MB 2048x1536 noisy PNG resized to1920x1440. Existing exact-output isolated server product/Home upload acceptance retained. GitHub acceptance/deployment still required; do not claim physical handset success. Keep issue29 open until the original phone photo succeeds on that handset.

## Eight-format photo capability verified and published — 2026-10-16

- Owner clarified that the remaining item was multi-format photo upload capability. Closed that capability gap, rather than leaving HEIC/HEIF dependent on native browser decoding or the original customer sample.
- Explicit inputs: JPG/JPEG, PNG, WebP, HEIC, HEIF, AVIF, GIF, BMP. Native decode first; unsupported-native HEIC/HEIF uses self-hosted pinned heic-to1.6.6 CSP worker decoder, loaded lazily. Noncanonical formats become validated JPEG/PNG/WebP before upload. GIF imports as a static first frame. Product and Home share the same pipeline. Product pending camera previews now prepare before save, preserve original source for retry and reuse prepared output during upload.
- Retained20MiB input,8MiB canonical upload, six-image product gallery,1920px optimized longest edge, server MIME/decode/rewrite/authorization/revision/ownership checks; decoded64MP ceiling and45-second conversion wait. No claim of arbitrary TIFF/RAW/PDF/SVG/corrupt inputs. No external photo service.
- PR35 merged5a11df8962111d05ebbe0340edec1889d17d211a. Final dedicated Image format acceptance38927801657 PASS: actual Chromium reads all eight binary formats, verifies dimensions and retained colored pixels with external requests blocked, rejects disguised PNG/corrupt HEIC. Exact browser output files then pass isolated Laravel authenticated product AND Home upload, persistence/reload, publication and public display:139 assertions. Synthetic fixtures only; no production user/photo credentials or records.
- Final PR frontend38927801682 and backend38927801650 PASS. Main Backend CI38928014920 PASS108tests/1075assertions; FTP38928014940 PASS75frontend checks/type-check/build/28frozen guards/scopedTest29/root publication. Backend code deploy38928014905 PASS (backend test addition, no runtime server validation/schema weakening).
- Independent production checks: root200 loads index-B4pF2943.js; main JS, BackendProductEditor-DlGFddHX.js, heicDecoder-Dlx34Tta.js, heic-to-B9edJ3jv.js and LGPL notice all200 with matching SHA256 against verified build. Decoder chunk is self-hosted and lazy; it is not added to the initial browsing bundle. Selected Test29/root revision2026-10-16-eight-image-formats; frozen01–28 preserved.
- Format capability is DONE under the explicit supported list and budgets. Actual failing customer's exact original bytes/physical handset and Baghdad network remain separate real-world acceptance items, not evidence that eight-format software capability is unfinished. No manager session was available for a live production upload; full upload/display acceptance above used isolated real Laravel/SQLite and real browser conversions. Do not claim an upload on the customer's own handset or Iraq connectivity.
- Source decisions, fixture provenance, limits and exact acceptance workflow: docs/IMAGE-FORMATS-20261016.md.

## Remaining acceptance follow-up and cache repair — 2026-10-16

- Public UI checks in the live cloud desktop browser: HelpSheet opens with 86 questions / 21 topics; searching ۶ رقمی returns exactly one correct answer and its accordion expands; Persian product code ۱۱۰۰۰ returns exactly one product. Product page shows 280 records. Three sampled actual backend thumbnails (media 20/283/188) loaded in the browser. This is limited desktop/browser acceptance, not handset or all-device coverage.
- Five bounded public image reads (two concurrent maximum) PASS HTTP200 + WebP decode: product77/card 800x1067 (34188 bytes), product283/thumb 320x332 (8598), product188/thumb 320x427 (4932), home64/card 800x450 (37432), home65/card 800x600 (51984). Observed request times 5.07–6.86 seconds in this environment; no claim of eliminating customer network latency.
- Found an actual warm-cache response defect: production home-media maps contained __PHP_Incomplete_Class_Name metadata. Laravel13 serializable_classes=false rejects cached stdClass maps; nonserializing array-cache tests missed it. PR #34 caches plain arrays, casts only at the JSON boundary and versions the key to bypass old entries without global cache purge or security-policy change. No published image selections or private data modified.
- PR #34 merged as edad2569f18b5e8ba11649356c909d84d184411d. PR Backend CI38916802362 PASS: 108 tests /1075 assertions, including a real serialized database-cache round-trip regression. Main Backend CI38916921055 PASS; guarded Backend Code Deploy38916920926 PASS; FTP38916921028 PASS (backend-only change, UI untouched).
- Independent post-deploy home-media reads twice returned200, identical maps with six image targets and six source sets, no PHP class metadata, preserved image selection; observed6.26/5.58seconds. See docs/HOME-MEDIA-CACHE-20261016.md for ranked options, cause and test scope.
- Remaining blocked acceptance is explicit: original failing camera file + authorized actual handset upload/display, and an actual Baghdad/Zain/Wi-Fi client check with timestamp/error. Neither the original file, a manager test session nor an Iraq network endpoint is available here. Do not claim these are fixed or broaden changes to DNS/CDN/hosting on that basis. Issue #29 remains open. Customer draft requests the original failed image and exact error/network if the problem persists; no message was sent by the agent.
- Previous six-digit signup/username+mobile login/profile persistence live acceptance remains valid. Frozen01–28, active Test29/root asset files, backend authorization and cache unserialization security policy preserved.

## Verified GitHub and production closeout — 2026-10-16

- GitHub connection and actual write capability verified by branch creation, commits and merges. PR #32 merged as b151ebf002ea08b667e4408af598877543bdeff8; compatibility PR #33 merged as cedda26279c4b6949332e1573425b9e79b790a11. Final runtime includes optional six-digit customer PIN, shared alias failure budget and Unicode-digit compatibility for existing stronger passwords. Exact legacy password checks, email/admin/Google policies preserved.
- Backend PR32 CI 38903071111 PASS; PR33 CI 38903485605 PASS. Final main Backend CI 38903591449 PASS: 107 tests / 1060 assertions; dependency audit PASS. Code Deploy 38903189053 and final 38903591526 PASS; final deploy job 116981601059. Earlier PR31 additive migration deployment 38870473270 independently confirmed SUCCESS.
- Frontend PR32 38903070993 PASS. FTP release 38903189192 PASS: 74 focused frontend checks across 19 files, type-check/build, 28 frozen snapshot guard, scoped Test29 upload and guarded root promotion. Final backend-only FTP 38903591429 PASS (no frontend publication required).
- Independent public HTTP: root 200 serves Test29 index-DkG3KY3c.js; main JS and HelpSheet-D0j0PVxt.js SHA256 exactly match local verified build. Existing searchable 86-question / 21-topic HelpSheet preserved and signup guidance updated; full guide remains Persian with four-language controls.
- Actual production service acceptance using ONLY one synthetic customer (id 9): 123456 rejected; six-digit signup without SMS 201; own session/read successful; synthetic shop fields saved; logout guest401; repeat login by username and by mobile both 200 with same customer ID and all saved fields intact; final logout guest401. Used reserved fictional NANP phone; no SMS/messages sent. No credentials/session values recorded. Synthetic QA record remains explicitly labeled; no real customer records were read or edited.
- OPEN and not inferred from these successes: original failing handset photo upload/display, real mobile/desktop visual acceptance, Baghdad connectivity and customer network latency. Issue #29 stays open for those remaining gates. No DNS/host configuration, dependency, database-schema or frozen snapshot changes in this follow-up.

## Customer PIN follow-up — 2026-10-16; publication gates pending

- GitHub read access restored; actual branch creation on `fix/customer-pin-release-20261016` succeeded, proving repository write access. Base main: `078f661156f473802a675cdd2982d161e547a9ff`.
- Recovered the latest Work Handoff ZIP and compared against current source. Existing HelpSheet already contains 86 questions / 21 topics with Persian search and four-language controls: preserved it rather than introducing the bundled duplicate HelpView. Updated existing account FAQ to explain no-SMS phone signup, PIN option and unavailable phone-only recovery.
- Added optional six-digit customer PIN with common/repeated/sequential codes rejected; Persian/Arabic PIN digits supported. Kept existing 8+ letter/number option, exact legacy phone password bytes, and email/admin/Google policies. A shared customer-ID failure budget (10 / 15 minutes) prevents switching between username and mobile to evade it; identifier 5/min and IP 30/min remain, identifier 30/hour added. No schema change, customer data, credentials or frozen /t/01..28 touched.
- Local: type-check, 12 focused Vue checks (FAQ count/search/signup guidance, image preparation and home media targets), production Vite build and diff whitespace checks PASS. PHP runtime is unavailable locally; added unit and four authentication regressions to GitHub PR CI and code-deploy gates. Server tests MUST pass before merge; do not infer their result from frontend checks.
- Selected root remains Test29; revision `2026-10-16-customer-pin-help-release` requests guarded frontend/root publication after merge. Existing deployment safety, backup and no-delete rules preserved.
- OPEN: CI, merge and post-merge deployment evidence; original failing phone image, live authenticated signup/profile, Baghdad network and device/visual acceptance. Issue #29 remains open. Do not claim live repair from branch publication alone.

## P0 batches 1+2 merged — 2026-10-16; live publication and handset acceptance still OPEN

- Batch 1 PR #30 merged as dcbe3e85: camera image picker + byte validation, native-HEIC-to-WebP where browser-supported, no early old Test26 Home images, fingerprinted public Home index cache, customer-owned business fields in canonical profile. Focused PHP 97/959 and Vue 23/23, TS/build PASS. Upload with the customer's actual camera photo is NOT verified; HEIC lacking browser decoding still fails safely rather than bypassing server validation.
- Batch 2 PR #31 merged as 5b2c2c67: username/mobile/pass sign-up and repeat login (no SMS) via add-only unique customer_login_identities. E.164, Persian/Arabic digits, login rate limiter, hashed password, generic validation, reserved admin alias protection, no account merging by unverified mobile. Existing email/password, Google and admin unaffected. CI on PR #31 PASS: PHP 101 tests / 1005 assertions; frontend 23 unit tests, type-check and Vite build. Frozen /t/01..28 untouched.
- Selected guarded /t/29 and root selector revision 2026-10-16-phone-password-customer-batch2; main merge triggers existing additive Laravel deploy (migration), FTP Test29/root and backend code deploy guard. The connector can observe only PR workflow results, not post-merge push publication. Web probe of armaghantrading.com currently fails from this environment. DO NOT assert successful root/host deployment, direct Android photo upload, Baghdad connectivity, 40-second load latency eliminated, or account signup in live production without independent evidence.
- Next strictly necessary acceptance: verify GitHub Actions backend additive deploy and FTP Deploy success, inspect live /backend/api/customer/session guest401, verify actual no-OTP phone registration, logout/login/profile persistence with *test* identity (no real customer data); upload original failing handset photo using real admin test product and confirm card display; from Iraq verify Home load and customer reachability. Login phone ownership remains unverified by design; do not link existing CRM records by phone or promise SMS-less account recovery. Keep issue #29 open until these gates pass.

## 2026-10-16 P0 run 2 — customer self-signup without SMS (PR pending)

Owner asked to finish customer complaints in the fewest safe runs. Batch 1 merged as `dcbe3e85` (PR #30); its production deployment and original-phone image acceptance still require separate verification. Batch 2 introduces real customer self-registration with username + E.164 mobile + password and login using username OR mobile (existing email/admin/Google preserved), no SMS/OTP, no cross-link to CRM records by unverified phone.

Architecture choice: rank 1 = create-only `customer_login_identities` table (unique normalized username, unique E.164 phone, one-to-one User); register as customer via a random reserved `@accounts.armaghan.invalid` email because historical `users.email` is non-null. Synthetic emails are hidden from customer responses; never send email to them. Old email registrations continue. Alternatives ranked: (2) nullable ALTER users.email / new columns—host SQLite schema migration risk; (3) phone stuffed in users.email—legacy semantics broken; (4) browser-local accounts—unsafe; (5) external OTP provider—cost/contrary to requested no SMS. Strict username lowercase (a-z/0-9/._-), country-coded phone normalized including Persian/Arabic digits, limited login attempts (normalized account key), Laravel hashed password, reserved admin aliases denied. Ownership of mobile number remains UNVERIFIED; no account recovery or owner-sensitive data association should trust that number.

Files: new phone identity migration/model/CustomerPhone utility; PasswordAuthController & AppServiceProvider; customer session response; LoginSheet.vue / customerSessionApi.ts / four-language i18n; focused CustomerPhoneRegistrationTest.php + CI gates; root release selector Test29. No frozen /t/01–28 changes. Verification gates: PR backend focused tests with migration on isolated DB, front Vue type-check+targeted tests+build, guarded additive deployment for migration, Test29 and root promotion, actual no-OTP account registration/login and media phone acceptance. Do not mark live success or HEIC browser-decoder availability without remote evidence. Source docs: Laravel 13 auth/validation/RateLimiter and MDN mobile file accept.

## P0 customer complaints — 2026-10-16: scoped batch 1 on review branch (NOT PUBLISHED)

Issue #29. Pre-analysis against main: mobile-photo input only JPEG/PNG/WebP; native HEIC camera selection blocked; validated PNG could still fail when all browser decoders refused it; root Home painted Test26 local photos before asynchronous current Home index (reported ~40s swap); customer dashboard had only company/WhatsApp and wrote a demo customer store first even for production, despite canonical customer_business_profiles fields already existing in admin since 2026-10-06. Production password sign-up is email-only; phone/password without SMS not implemented yet. No old frozen test folders touched.

Selected ranked solutions: (1) exact format sniff + server-authoritative pass-through for <=8MiB canonical PNG/JPEG/WebP and native HEIC->WebP where supported, (2) remove stale prefetch visual (neutral skeleton until current Home index returns), server-side cached dimension/index response keyed by published selection, (3) extend existing self-service authenticated PATCH to the canonical business profile with no admin flags, (4) additive customer phone identity + account registration/login as **batch 2** to avoid unsafe quick schema/auth changes. Other options considered: unrestricted accept-only bypass (unsafe); changing server MIME without decoding (unsafe); static hardcoded images (stale); duplicating customer profile in localStorage (divergent); broad backend/auth redesign (high regression). Best-choice reasons: changes confined to existing contracts, authoritative server validation and transactions retained, mobile controls explicitly accessible, easy rollback. Technical reference: MDN HTML accept/capture; Laravel 13 file MIME validation and cache docs. See #29.

Batch 1 code on `fix/p0-20261016-media-customer-profile`: frontend picker includes image/* + HEIC; signature-based HEIF import converts via native browser decoder only (does NOT claim all Android browsers decode HEIC); JPEG/PNG/WebP valid byte signatures may safely pass to Laravel content/decode validation when browser's image decoder fails; Home stays neutral until published current index loads, no old-photo flash, with explicit hero retry; Home index dimension responses cached server-side under selection-dependent content fingerprint (not stale across publish); authenticated customer PATCH and response persist all existing public business fields and keep pinned/priority/user_id server-only; customer-facing dashboard form uses real session. Added narrow mobile-image and customer-isolation regression tests.

Important unresolved acceptance gates: actual problematic phone sample / real Android/iOS HEIC browser decode, fresh admin upload and display from production, timing 40s on customer handset, dynamic server media fetch latency, UI type-check/build + PHP tests and guarded /t/29/root deploy. Branch changes alone are NOT live fixes. Auto-media change may need a bundled HEIC decoder or server conversion if real device lacks native decoding; prove it using original bytes. Do not weaken file validation, bypass login/CSRF or claim zero regressions. Batch 2 phone/password registration needs create-only unique phone identity and protected role-bound login, not OTP.

## Mobile image-format upload correction published — 2026-10-08

Source0f3e237484efc73b843db9be81cab9baf830b1c2; FTP37734069912 PASS: QA113169556272 (71tests/19files, type-check/build/safety), Test29deployment113169749675 and guarded root113170444294. Local22focused preparation/submission/editor-safety checks PASS. Four preparation defects reproduced before correction; native image fallback, PNG-only encoder and invalid-content cleanup additionally covered. The unit decoder is mocked; its PNG fixture was independently decoded/verified and the six preparation checks rerun PASS after correcting that fixture.

Independent HTTP200 root points to index-B_hJ4pe1.js. Both that bundle and BackendProductEditor-CdL4L72f.js match local SHA256. Byte-based canonical MIME/extension and native decoder fallback now serve both product and Home uploads; resize no longer falls back to oversized dimensions when encoded bytes grow. Invalid-content/preparation messages are localized separately. No backend/security/limit/dependency changes. Files remain staged on failure; immutable product identity and sequential fresh revisions remain unchanged.

Original screenshot PNG bytes were not supplied, so exact rejection cause and real-phone authenticated submission of that file remain unverified. Intermittent hosting/photo delivery instability and historical queued-release cancellation remain separate open P0s; no all-device guarantee or host-outage resolution is claimed.

## Photo loading/retry controls published — 2026-10-07

Source9d6aeb614a390119f046f99774f41f7d2670c5f8. FTP37653930573 PASS: QA112904170348 (56tests/17files, type-check/build/safety gates), Test29deployment112904523305 and guarded root112905496919. Local8focused media tests PASS; a temporary DOM-render diagnostic additionally exercised actual SmartImage spinner→two automatic retries→manual arrow→fresh request→successful load/removal of controls PASS. No new dependency, backend mutation or frozen-version changes in this follow-up.

Independent HTTP200 root bundle index-D8m-etk8.js, product UI chunk ProductGrid-OSWyjao6.js and ring CSS ProductGrid-PBbJPMA8.css all match local SHA256. Three total automatic attempts, then user-initiated new cycle.25s per active request; two photos at once/browser; no fake retry for zero-photo cards. Current remaining P0s are intermittent hosting timeouts/503, real-phone/fresh authenticated upload acceptance and prior queued FTP37642388074 cancellation (GitHub sign-in approval remains unanswered). Application delivery/recovery changes are published; all-device success and elimination of hosting failures are not claimed.

## Owner follow-up: photo loading ring and manual retry — 2026-10-07 (publication pending)

Product cards show a small spinning ring only for actual photos while receiving/waiting/retrying, retaining the chosen no-photo loading image. Three total automatic attempts (initial +2 after1.5/4s); each active network attempt bounded25s. On exhaustion show an accessible48px Lucide circular-arrow button; user activation requests a fresh URL and renews the bounded cycle. No spinner/retry on products with no uploaded/source photo; translated labels in all4languages, keyboard focus and reduced-motion support.

Two simultaneous public photo requests per browser cap bursts; completion/error/timeout/navigation releases capacity, offscreen30% preload preserved. Final original-task checks encountered three timeouts and one503 during a small photo batch; next bounded health/photo reads returned200. This transient host failure is observed, not attributed conclusively to a phone or claimed eliminated. No host-account/cache/security configuration change. Focused regression/type-check/build and guarded Test29/root publication pending.

## P0 product-photo repair published — 2026-10-07

Sourcec533b8cd42230b00b8ef69a9799ffeb66e9645ea published. Backend CI37652138568/job112897902687 PASS95tests/943assertions; Code Deploy37652138589/job112897960485 PASS38tests/474assertions, guarded activation/smoke/temp cleanup. FTP37652138646 PASS53tests/16files, type-check/build, Test29job112898450733 and root112899477618. Independent root bundle index-6nlcvcCI.js matches local SHA256 and contains photo-recovery cache revision; all frozen lanes/original uploads preserved.

Post-activation public samples77/223/185/3: HTTP200 WebP thumbnails8–12KB, no Set-Cookie, independent media1200/min; categories200 without cookies/catalog120/min. Remaining host latency7–9s in this environment is real and not claimed solved. A temporary focused diagnostic merged all202 actual public catalog products/recent media223 successfully. Cloud UI cannot access /backend/api/catalog/products (ERR_BLOCKED_BY_CLIENT); real-phone and authenticated fresh-upload acceptance therefore remain open. Old FTP37642388074 remains queued; cancellation was previously blocked at GitHub sign-in by automatic approval review, explicit sign-in approval unanswered. Do not bypass that boundary; older UI publication could still supersede the current UI, while this backend fix is independent.

## P0 product-photo delivery repair — 2026-10-07 (publication pending)

Owner reports uploaded photos failing on several phones. Live guest checks: catalog 202 products, sampled legacy/recent media77/78/54/55/46/47/41/186/223/185/3/80/162 all HTTP200 WebP thumbnails7–25KB, but requests6–12s; public photo responses emit XSRF cookies and share numeric throttle bucket with catalog/auth. Device failure cannot be inferred from these successful samples alone.

Bounded repair: independent public-media1200/min/IP and catalog120/min/IP buckets; public GET catalog/Home/photo routes skip session/cookie/anti-forgery middleware while retaining route binding and all authenticated/mutating protections. Startup registration resolves Product canonical paths before model boot. Public derivative repair avoids media-row writes/editor revision changes; reduced fallback variants cache only60s. Frontend retries public product photos twice after1.5/4s with fresh URLs, cancels on navigation/unmount, keeps no-photo loading fallback and30% viewport preload; fresh media revision and up to3 concurrent catalog pages reduce serial hydration delay. Originals/private data/schema untouched. Focused regression/build and guarded Backend/Test29/root deployment pending; no claim of real-phone acceptance yet.

## انجام شد — ویرایش فقط همان محصول و دریافت تازه پس از رفرش — ۲۰۲۶-۱۰-۰۷

## انتشار ترتیب، جست‌وجو و مرکز راهنما — پایان کار کد، مانع تثبیت صف — ۲۰۲۶-۱۰-۰۷

- موجودها پیش از قابل‌تولیدها؛ جست‌وجوی کد فارسی/عربی/لاتین و نام‌های ثبت‌شده؛ راهنمای فارسی۸۶پرسش/۲۱موضوعِ بازشونده و جست‌وجوپذیر، با بارگذاری فقط هنگام بازشدن، انجام شده‌اند.
- کد نهایی9754d74 و انتشار37642866586 موفق: بررسی112865860499 با۵۱آزمون محدود انتشار/۱۵فایل، بررسی نوع و ساخت، حفظ۲۸نسخه منجمد؛ تست۲۹112866394264 و ریشه112867948523 موفق. شش آزمون محلیِ همین تغییر موفق؛ پیش‌آزمون سه شکست مرتبط را بازتولید کرد.
- ریشهassets/index-CDuF5PFl.js پاسخ۲۰۰داد و هش کاملش با ساخت نهایی یکسان بود. بدون تغییر سرور، داده تجاری، دسترسی، وابستگی یا نسخه‌های منجمد. پذیرش دیداری/گوشی یا مدیر ادعا نشده.
- مانع باز: دو انتشار قدیمی37642388074 (95dd1b8) و37642424881 (7c0037d) هنوز خاتمه نیافته‌اند؛ اجرای راهنما قدیمی پس از نسخه نهایی وضعیت درحال‌اجرا و سپس صف نشان داد. ممکن است محتوای تست۲۹/ریشه را به منبع قبلی برگردانند؛ تثبیت نهایی نیازمند لغو آن دو و بازخوانی ریشه است. ابزار متصل فرمان لغو ندارد.
- آغاز ورود به گیت‌هاب برای کنترل صف توسط بازبینی خودکار رد شد: مجوز کلی مخزن را مجوز مشخص ورود و لغو انتشار ندانست. ورود انجام نشد، اعتباری دریافت نشد، رد شدن دور زده نشد. تأیید مشخص مالک برای ورود امن/لغو فقط این دو انتشار قدیمی لازم است؛ انتشار موفق نهایی نباید لغو شود.


## مرکز راهنمای فایل مشتری — ۲۰۲۶-۱۰-۰۷

- ۸۶ پرسش در ۲۱ موضوع، بر پایه فایل «مرکز راهنما(2).docx»، با پاسخ بازشونده، جست‌وجوی سؤال/پاسخ/موضوع و انتخاب موضوع؛ ساختار بومی مرورگر و صفحه‌کلید در پنجره راهنما رعایت شده.
- راهنما فقط هنگام بازشدن بارگذاری می‌شود تا حجم خواندن نخست محصولات افزایش نیابد. متن کامل فعلاً فارسی است؛ راهنمای کوتاه و کنترل‌های چهار زبان حفظ شده و زبان متن کامل صریحاً مشخص است.
- پاسخ‌هایی که از دکمه تأیید مشتری یا سفارش مجدد ناموجود صحبت می‌کردند، با مسیر واقعی واتساپ و ثبت مدیر هماهنگ شدند؛ فایل‌های سفارش فقط در صورت انتشار واقعی برای مشتری معرفی می‌شوند. متن منبع اصلی تغییر نکرده و فایل خصوصی/پایگاه داده وارد مخزن نشده.
- شش آزمون محدودِ ترتیب/جست‌وجو/پوشش راهنما، بررسی نوع و ساخت موفق؛ کنترل‌های حفاظت انتشار محلی موفق. کد ترتیب/جست‌وجو95dd1b8 و اجرای انتشار37642388074 فعلاً در صف گیت‌هاب؛ راهنما7c0037d در مخزن ثبت شد؛ اجرای37642424881 نیز در صف و بدون هیچ مرحله شروع‌شده است. توقف صف را با موفقیت انتشار یکی ندانید؛ بعد از پایان، تأیید فایل‌های ریشه و پذیرش محدود جست‌وجو/بازشدن پاسخ لازم است. پذیرش مرورگر تولید هنوز ادعا نشده.


## ترتیب محصولات و اصلاح جست‌وجو — ۲۰۲۶-۱۰-۰۷

- موجودها پیش از قابل‌تولیدها، با حفظ ترتیب داخلی هر گروه؛ فیلترهای دسته/زیردسته/وضعیت محفوظ و آرایه اصلی بدون تغییر است.
- جست‌وجو ارقام فارسی/عربی/لاتین، پیشوند «کد»، ی/ک عربی، نیم‌فاصله و نام‌های ثبت‌شده چهار زبان را می‌پذیرد. نام فعلی محصول و عنوان زیردسته هم جست‌وجو می‌شوند.
- پیش‌آزمون سه شکستِ مرتبط را بازتولید کرد؛ چهار آزمون محدود همان فایل پس از اصلاح موفق. بررسی نوع و ساخت برای انتشار لازم است. بدون تغییر سرور، داده واقعی، وابستگی یا نسخه‌های منجمد. انتشار محافظت‌شده تست۲۹/ریشه در حال انجام؛ پذیرش مرورگر ادعا نشده.


- علت با دو آزمون قبل از اصلاح بازتولید شد: تطبیق بر اساس کد متغیر، کارت قبلی را کنار کارت جدید نگه می‌داشت؛ رکورد سروری غایب نیز به‌اشتباه نمونه محلی محسوب می‌شد. جست‌وجوی عمومی صفحه اول می‌توانست محصول اصلی را پیدا نکند و حالت ساخت را فعال کند.
- دریافت و ویرایش با شناسه ثابت سرور؛ ویرایش عادی کارت بدون شناسه سرور رد می‌شود؛ در بارگذاری یا خطای دریافت، ویرایش نمونه‌های محلی غیرفعال است. افزودن فقط از دکمه صریح افزودن محصول انجام می‌شود؛ ایجاد ضمنی از ویرایش عمومی حذف شد. غیبت یا خطای محصول ثبت‌شده هرگز به ساخت تبدیل نمی‌شود. تصویر، نام‌های زبان‌ها، ویژگی‌ها و شناسه محلی مطلوب‌ها حفظ می‌شوند. ذخیره دوم و کلیک هم‌زمان همان محصول را تغییر می‌دهند؛ پاسخ نامطمئن مانع ساخت مجدد می‌شود.
- پاسخ ذخیره فوراً همان کارت را جایگزین می‌کند. تطبیق بر اساس شناسه، نسخه نمایشی تکراری را جمع می‌کند؛ فهرست موفق سرور تنها مرجع محصولات است، پس دستگاه دوم نمونه محلی قدیمی را بازنمی‌سازد. خطای شبکه فهرست موجود را حذف نمی‌کند. هیچ محصول واقعی یا حسابی حذف یا برای آزمون ساخته نشد.
- بازخوانی پس از ذخیره از نشانی تازه برای دسته‌ها و تمام صفحات محصولات استفاده می‌کند تا پاسخ عمومی stale-while-revalidate اطلاعات ذخیره‌شده را عقب نبرد؛ پاسخ عمومی سرور دارای cache/SWR است؛ دریافت آغازین نیز تازه می‌شود تا رفرش از پاسخ عمومی قدیمی استفاده نکند. مرورگر این محیط۸۵کارت نشان داد، در حالی که دریافت مستقلِ تازه۹۱ و سپس۹۸رکورد داشت؛ این اختلاف به‌تنهایی تشخیص قطعی کش نیست، زیرا بازکردن مستقیم مسیر داده در همان مرورگر با ERR_BLOCKED_BY_CLIENT مسدود شد. کنترل۳۰ثانیه‌ای خواندن تکراری و تجمیع درخواست هم‌زمان حفظ می‌شود. دریافت تازه شروع صفحهc995a08/FTP37572750924 و محدودکردن ویرایش عمومی به رکورد موجودd5e3df5/FTP37573270337 در تست۲۹ و ریشه موفق شدند. آزمون قطعی رد ویرایش کارت بدون شناسه اضافه شد. دو نشانی تازه عمومی در تولید۲۰۰ گرفتند.
- سرورabe2309: CI37571114785/job112629731386،۹۳آزمون/۹۳۲تأیید موفق؛ Code Deploy37571114767/job112629770393،۳۲آزمون/۳۹۱تأیید و فعال‌سازی/پاک‌سازی موفق. آزمون SQL تغییر کد و ذخیره دوباره تعداد۳۱رکورد آزمایشی و همان شناسه را ثابت نگه داشت و ویژگی حفظ شد. بدون تغییر ساختار پایگاه داده.
- رابط4ea3e6d/FTP37571385827، مرجع سروریbbd92f2/FTP37571730722 و خواندن تازه99b6f81/FTP37572223386 در تست۲۹ و ریشه موفق؛ بررسی112633199686 با۴۵آزمون ضروری در مرحله خواندن تازه، نوع/ساخت، حفظ۲۸نسخه قدیمی و کنترل مرز احراز هویت موفق؛ ریشه112633794740 موفق. تغییر assertion قدیمی قرارداد مدیریت صرفاً v-if را با زنجیره واقعی v-else-if تطبیق داد؛ آزمون‌های موجود حذف نشدند.
- فایل مرحله خواندن تازه ریشهassets/index-DKFeh0g-.js با هش کامل ساخت نهایی تطبیق داده شد. مرورگر عمومی فایل نسخه تازه را بازخوانی کرد و۸۵کد یکتا نشان داد؛ این صرفاً مشاهده نمایشی است و تأیید دریافت تازه داده نیست. کاتالوگ زنده هم‌زمان تغییر می‌کرد، بنابراین شمارشِ زمان‌های متفاوت معیار تشخیص محصول تکراری نیست؛ رکوردهای واقعی احتمالی قبلی خودکار پاک نشدند.
- انتشار نهاییd5e3df5: بررسی112636471198 با۴۶آزمون ضروری/۱۴فایل و بررسی نوع/ساخت موفق؛ ریشه112637127235، کنترل احراز هویت و تأیید فایل‌ها موفق. فایل نهاییassets/index-CNzzzg2g.js در ریشه با هش کامل ساخت نهایی تطبیق داده شد؛ فهرست کارها به‌روز شد. بدون تغییر وابستگی، ساختار پایگاه داده یا نسخه‌های منجمد.
- تنها پذیرش بازِ همین اصلاح: ویرایش عملی با نشست معتبر مدیر در مرورگر تولید؛ نشست این محیط مهمان است؛ مسیر داده در مرورگر با ERR_BLOCKED_BY_CLIENT مسدود شد، پس پذیرش مدیریتی مرورگر تأیید نشده. این خطا محدودیت همین مرورگر است و با خطای سایت یا مقابله با ربات یکی نیست؛ دریافت مستقل عمومی۲۰۰بود. ورود دور زده نشده. مشتری پس از پایان کار جاری، صفحه را برای دریافت نسخه جدید تازه کند. سایر کارهای قبلی در فهرست یکتای زیر باقی‌اند.

## فوری — اصلاح رنگ بیضی‌ها و دکمه‌های مدیریت — ۲۰۲۶-۱۰-۰۶

- رنگ ثابت بسیار تیره #101A44 در بیضی کد و وضعیت حذف شد؛ هر دو از رنگ مشترک برند #0714C2 استفاده می‌کنند. عبارت فارسی قابل‌تولید نیم‌فاصله دارد. متن، ارتفاع و حاشیه داخلی وضعیت در هر حالت روشن/تیره نسبت به اندازه مشاهده‌شده قبلی۷٪ کاهش یافته است. انتشار77207cf/FTP37488716618 در تست۲۹ و ریشه موفق.
- مرحله دومِ خواسته مالک: دکمه‌های ردیف مشتری/کاربر فقط آیکون، نام دسترس‌پذیر و راهنمای کوتاه دارند؛ گروه مرتب با سطح لمس۴۴پیکسل. نام حذف در چهار زبان کوتاه شد؛ تأیید، هشدار، دریافت بکاپ و بازگردانی سروری حفظ شدند. هیچ حساب واقعی حذف نشد.
- ایراد پین: فراخوانی بازخوانی قبلی با قفل داخلی saving متوقف می‌شد. پس از ذخیره، همان صفحه از سرور بازخوانی می‌شود تا وضعیت و ترتیب فوراً به‌روز شود. یک آزمون مستقلِ همین رفتار موفق؛ بدون داده واقعی یا تغییر دسترسی.
- بررسی نوع/ساخت موفق؛ سه آزمون ضروری بکاپ، دریافت محصولات اشتراکی و نزدیک‌دید موفق. پذیرش تازه حساب مدیر هنوز نیازمند نشست معتبر است. عکس سروری خانه۲۰۰؛ نمونه مسیر واقعی محصول۴۹ در مرورگر بارگذاری شده. زمان شبکه محیط اجرا برای عکس خانه حدود۱۰ثانیه بود؛ هنوز علت میزبان/شبکه تفکیک نشده است.

پایان انتشار: مرحله دوم4a845bc و FTP37489641902، بررسی112358734784 و ریشه112359927750 موفق؛۳۱آزمون ضروری، بررسی نوع و ساخت موفق. مرورگر ریشه نسخه compact-admin-actions را دریافت کرد؛ رنگ هر دو بیضیrgb(7,20,194)، فونت وضعیت11.6064px در مقابل12.48px پیشین، ارتفاع25.4375px در مقابل27.328125px با گردکردن پیکسل. عکس نتیجه armaghan-brand-pills-1791301563547.jpg ذخیره شد. پذیرش مدیریتی مرورگر هنوز باز است؛ نشست مدیر موجود نبود.

بررسی واقعی جدید اشتراک: انتخاب دو محصول ثبت‌شده11110/11112 در نشست مستقل مهمان لینک۵۴کاراکتری ساخت؛ مرورگر گیرنده پس از یک دریافت مجدد دقیقاً همان دو کد را نشان داد. بار اول پیام خطای عمومی داشت، پس دریافت اولیه بی‌خطا هنوز تأیید نشده. انتخاب کدهای محلی/قدیمی11001/11003 پاسخ۴۲۲گرفت؛ هماهنگ‌کردن فهرست نمایشی با محصولات فعال سرور برای اشتراک در صف فوری است. هیچ محصول حذف‌شده‌ای بازسازی یا مجوزی کاهش داده نشد؛ نشانی/توکن اشتراک در اسناد ثبت نشده.

فهرست یکتای باقیمانده (موارد انجام‌شده در تاریخچه دوباره صف نشوند):
1. جداسازی تأخیر میزبان/شبکه؛ رفع خطای اولین ساخت نسخه سبک و بازیابی عکس پس از شکست موقت.
2. پذیرش عملی آپلود، انتشار و بازخوانی عکس تازه خانه و محصول با مدیر واقعی.
3. پذیرش عملی ثبت/ویرایش مشتری، پین، فعال/غیرفعال و ذخیره پس از ورود دوباره.
4. پذیرش عملی بکاپ، حذف، آندو و بارگذاری بکاپ با رکورد آزمایشی مجاز؛ نه حساب واقعی مشتری.
5. رفع دریافت اولیه نامطمئن لینک کوتاه؛ هماهنگی فهرست نمایشی با محصولات فعال سرور در ران ویرایش کارت انجام شد. مسیر گیرنده دو کد ثبت‌شده را پس از دریافت مجدد نشان داد.
6. بررسی گوشی/تبلت واقعی: سرعت اسکرول، کشیدن گالری، زوم با دو انگشت، دو زبان/دو حالت رنگ و ذخیره ویرایشگر.
7. ثبت تعاریف ویژگی‌های شش زیردسته در سرور برای ویرایش مدیریتی، فقط در زیردسته‌های فاقد تعریف؛ نمایش پیش‌فرض‌ها قبلاً بازگردانده شده.
8. تکمیل تنظیمات و پذیرش واقعی ورود گوگل، ارسال ایمیل و ورود پیامکی؛ وابسته به سرویس و اعتبار معتبر.
9. بازنشانی امن حساب دیگر، قطع نشست‌هایش و اتصال حساب موجود به مشتری با اثبات هویت؛ تغییر رمز شخصی موجود است.
10. مخاطبان واتساپ نام‌دار، شماره‌های محافظت‌شده و تنظیمات مشترک هر دستگاه؛ قابلیت‌های تکمیلیِ پیشین.
11. پشتیبان رمزگذاری‌شده فایل‌های خصوصی و تمرین بازیابی فایل‌ها؛ پشتیبان روزانه پایگاه داده موجود است.
12. بارگذاری خصوصی صورتحساب/رسید توسط مشتری و تکمیل ثبت و تطبیق پرداخت؛ پیش‌فاکتور و مراحل دستی موجودند.
13. اختیاری و خارج از بچ فوری: فهرست اشتراک دائمی در حساب و اعلان صوتی پایان کار؛ ابزار صوتی عملیاتی در این محیط تأیید نشده است.

بچ پیشنهادی ران بعد: «قابلیت اعتماد کاتالوگ و عکس‌ها»؛ هماهنگی فهرست نمایشی با محصولات فعال واقعی انجام شد؛ سپس دریافت اولیه لینک و اندازه‌گیری درخواست‌های عکس، تشخیص جداگانه اولین بار/بار بعد، بازیابی یک‌باره و محدود عکس ناموفق، پذیرش مدیر اگر نشست معتبر فراهم باشد، یک بررسی نهایی گوشی. تغییر مسیر ذخیره یا حذف فایل اصلی بدون شواهد ممنوع. سایر پذیرش‌های مدیر در ادامه همین فهرست و وابسته به نشست معتبر هستند.

## Run2 published; focused live acceptance passed — 2026-10-06

Final root promotion5f7995e: FTP37484320906/root112340528104 PASS; final root browser navy code pill verified in dark mode too (same white Vazirmatn label/digits), light/English browser preferences restored. Root Home browser successfully rendered published11/card and13/detail with responsive srcsets. Remaining acceptance: authenticated manager fresh-upload/CRM journey; follow-up: initial cold derivative500/host latency and real-phone timing.

- Backend97433de27249781ad1e1030b96aa42dabf5528a4 activated by Additive Deploy37482096711/deploy112332693848: success, guarded activation, one create-only migration, temporary helper cleanup PASS. Backend CI37482096705/job112332585625:78 focused tests/678 assertions PASS. No production customer rows changed or deleted.
- UIb4120b29146f40076909a6f8105ebcd099c2bc01 adds grouped persisted customer business fields/pin, filter URL persistence and delayed scroll restoration, responsive Home srcsets, unified navy code label/digits pill and bottom-right Home category copy. Follow-upa7b6909 preserves the navy pill in dark mode too. FTP37482923655 QA112335598032 passed: type-check,30 existing/changed release tests and build; frozen01..28 preserved. FTP37482923655 Test29/root activation PASS. Follow-upa7b6909 Test29 PASS (37483358361); root selector revision advanced explicitly to promote that tested dark-mode CSS.
- Live public Home variants verified200/WebP: production11/card800x533/81,682bytes vs original2,681,971bytes (97.0% smaller); baby13/detail1600x800/69,684bytes vs2,031,185bytes (96.6% smaller). Responsive index exposes correct actual-width srcsets. First cold conversion read returned500; one subsequent bounded read returned200 and the derivative is present. Cold-generation/hosting latency remains a follow-up, not a claim of measured real-phone speed.
- Live root browser: Baby/category1 + Babywear/subcategory11 survived reload with exactly819px scroll before/after;20 matching products remained. Code pill reads کد ۱۱۰۰۱, navy rgb(16,26,68), label and digits both white and Vazirmatn FD. Home category banners stay640px tall; each copy is22px from right/bottom. Screenshot armaghan-batch2-1791298919484.jpg saved separately.
- Canonical CRM profile revision/search/pin and backup/Undo coverage passed isolated backend acceptance. Authenticated manager upload/CRM browser acceptance still requires a legitimate session; guest Home/product acceptance is independent. No auth bypass, TinyFish, broad local suite, destructive account operation or original-image replacement.

## Run2 implementation ready for guarded backend activation — 2026-10-06

- One create-only customer_business_profiles table links uniquely to existing Customer. Canonical admin create/update/search/revision expose bounded optional contact/address/commercial fields and pinned; company/country/status remain existing columns. Pin ordering usesCOALESCE to keep ordinary unpinned rows in newest-first order. Contact email/name never mutate login credentials.
- Parent-locked transactional profile writes; readable/encrypted archive snapshots include an existing business profile; legacy snapshots omit the new null key so old backup fingerprints remain compatible. Existing archived rows retain their profiles through Undo/import. Security/roundtrip acceptance added to the existing focused customer/account files.
- Home public API now selects existing/new uploaded thumb/card/detail WebP variants and supplies actual-width responsive srcsets. Existing original URLs remain compatible; originals unchanged. Shared bounded nonblocking/atomic derivative repair is reused, without updating Home editor revisions during delivery housekeeping. Draft/private preview remains authenticated and no-store; published-channel checks precede generation. Home legacy repair test verifies original SHA, no upscale and stable revision.
- Frontend implementation ready but held until backend activation: grouped customer form/pin, category/subcategory/search/status in query, safe route-scoped scroll saved on leave/background and restored after Products readiness with cancellation on user scroll. Private token/admin routes excluded. Owner additions: code label and digits in one navy pill with same inherited face/color; Home category copy bottom-right with readable bottom gradient.
- One local targeted unit pass:5tests/3files PASS; type-check/Vite build PASS; required frozen/editor/customer/root/FTP contracts PASS. Backend PHP unavailable locally; focused CI/additive checks and private pre-migration snapshot are required before activation. No production business/customer data edited or account deleted. Backend/publication/live single-pass acceptance PENDING.

## Run2 execution — customer business data, browsing position and lightweight Home media — 2026-10-06

Owner explicitly starts run2 and requests one final focused verification pass. Current main ad84884 confirmed; no prior run2 implementation exists. Selected ranked method: create-only one-to-one customer business profile; canonical existing Customer controller/form; product filters in hash query; safe route-scoped persisted scroll with DOM-ready restoration and user-interaction cancellation; responsive Home WebP variants using existing canonical Media Library/shared bounded derivative generator. Alternatives rank2 direct alteration of customers (8), rank3 unstructured notes/JSON-only business profile (6), rank4 parallel admin (4), rank5 browser-only customer persistence (2); selected approach10 preserves old columns and migration protections.

Execution checklist:
- [ ] Canonical contact name, store name, contact phone/email/language, country/city/district/shop number, product group, purchase volume, cooperation/sales type; persisted pin sorted first; existing active/inactive and backup-first delete reused.
- [ ] Profile included in customer revision/search and readable/encrypted backup/fingerprint; old archives without profile remain compatible; parent-lock transactional writes.
- [ ] Category/subcategory/search/status restored from URL; refresh scroll stored only for safe non-token routes, bounded restoration after Products ready; user scroll cancels pending jump.
- [ ] Existing/new Home uploads serve aspect-preserving thumb/card/detail WebP; originals untouched; same-channel public selection and draft authorization maintained; no repeated expensive conversion or blocked worker.
- [ ] One focused final pass for changed behavior + type-check/build and necessary guarded publication checks. Backend additive lane snapshots private database before create-only migration; activate backend first, then guarded Test29/root UI release.
- [ ] Verify public legacy Home image byte reduction and one live category/subcategory/scroll reload. Real authenticated manager upload/CRM acceptance only if a valid session is available; never weaken auth to manufacture it.

## Verified batch1 publication and cold Home-file recovery — 2026-10-06

- UI81ecff30e3bb6263e88a70a7eb459efea67af45c published at Test29/root: FTP37477293280 PASS (QA112315982989, Test29upload112316265609; root promotion PASS). Live revision2026-10-06-home-customer-batch1. Browser: category banners now640px vs observed prior320px at the same desktop size; all3 capability borders2px; Why outer radius17.6px,3px transparent gaps, four square internal rows with0px border. No external placehold.co images. Persian product cards show کد ۱۱۰۰۱ and قابل تولید on rgb(16,26,68).
- Backendb1be912bdcd19361c119c7e4309bf94fba08207f activated: Backend CI37478016618/job112318474941 PASS (76focused tests/640assertions in5.12s, including separate-process cold-media regression); Code Deploy37478016953/job112318550913 PASS (16media/auth tests/125assertions, guarded activation/temp cleanup). No migration, private data update or fresh product/customer creation.
- Production Home index already contained published production11 and baby13. Before fix both standalone public image URLs404/21bytes. After startup registration of HomePathGenerator both200, PNG1536x1024/2681971bytes andPNG1774x887/2031185bytes. Fresh Home browser renders these actual Backend URLs with their decoded natural widths1536/1774, rather than local fallback. Fresh authenticated manager upload remains unexercised; existing persisted-public-image delivery is verified separately.
- Batch1 complete: Why unified, category height doubled, matching green capability borders, localized code prefix/fa digits, قابل تولید/navy pill, green white-icon WhatsApp contact, external English fallback removed, existing Home-file404 recovered. Desktop proof armaghan-home-batch1-1791296460943.jpg saved separately. No TinyFish or broad suite.
- Batch2 OPEN and authorized: full categorized canonical customer data + persistent pin (including backup/Undo schema coverage); persist category/subcategory/filters and scroll after refresh when content is ready; authenticated upload/publish/refresh round-trip. Add home lightweight derivatives: current uploaded PNGs remain2.68/2.03MB despite successful delivery; preserve originals, use bounded responsive derivatives and do not claim phone speed improvement without measurement. ProductsView currently keeps subcategory only in memory and router scrollBehavior unconditionally returns top0.

## Home published-file 404 diagnosis and bounded fix — 2026-10-06

Production public Home index returns capability.production/media11 and banner.1/media13, but both standalone public file reads return404/21bytes. Their existing uploaded records must not be replaced/re-uploaded merely to conceal delivery failure. StyleProfile registered its custom media/home path only on model boot; standalone Media file requests do not instantiate that model. AppServiceProvider now registers HomePathGenerator at every application startup, preserving canonical paths, publication checks and private admin access. One separate-process regression exercises a cold path read before any StyleProfile instance. Backend CI/code-only guarded deployment pending; no migration or production data mutation. Batch1 UI deployment still transferring. This bounded delivery fix is included in run1; full authenticated upload acceptance remains run2.

## Owner two-run Home/customer batch 1 — 2026-10-06

- Updated from current main32504df before changes. Other-chat manager media and direct Home-image edits preserved; prior root release FTP37449247225 succeeded. Do not duplicate that pipeline or claim real authenticated upload acceptance.
- Batch1 implemented: Why list is one outer rounded mint shape with square internal rows and3px transparent gaps showing page background; no internal colored borders. Category banner height doubles its existing responsive clamp (desktop24rem/76vw/40rem, mobile24rem/76vw/36rem), width unchanged. Capability panels and category banners share2px secondary-green borders.
- Persian product status defaults now قابل تولید; existing navy#101a44/gold pill retained. Product cards prepend localized code label and use Persian digits in fa without changing canonical code values/leading zeros. Real backend-customer rows show a green WhatsApp contact link with white official icon only for a usable phone; customer contact card and lead contact button share styling. Clicking opens chat only, no automatic message send.
- Home defaults no longer call external IMAGE REQUIRED images: all eight fallback paths use the existing local approved matching image. An uploaded image failure falls back locally. This is not proof of an uploaded replacement photo; upstream asset/network/upload failure diagnosis remains open.
- Local type-check and Vite build PASS; required frozen/editor/customer/root/FTP publication contracts PASS. No broad suite or TinyFish. No backend/schema or production customer-data mutation. Batch1 root/Test29 publication pending in this source commit.
- Batch2 OPEN: authenticated Home upload/publish/display acceptance and remaining actual failure fix; canonical full customer business profile/pinning including backup/Undo coverage; safe persisted route/subcategory/scroll restore after reload once lazy content is ready. All urgent items and categorized field schema recorded in BACKLOG. New customer contact email must not overwrite immutable login email; create-only additive migration and private pre-migration snapshot required if schema grows. Existing active/inactive/create/recoverable-delete flows retained.

## P0 — manager media reliability + direct home-image editing — 2026-10-06

Owner reports continued client complaints while the business manager signs in through the `amirau` alias. Main was checked before changing code: product media already has `thumb/card/detail` variants, card swipe + PhotoSwipe zoom, backgroundless 2px-shadow gallery controls, the 10% smaller producible pill, landscape-to-portrait server normalization, and active-admin authorization. These completed pieces are preserved rather than rebuilt. The existing alias test already proves a non-owner time-boxed admin mapped to `amirmashti1378@gmail.com` receives active-admin access; product and Home-media routes are `active.admin`, not owner-only.

| Rank | Method | Score | Why |
|---:|---|---:|---|
| 1 | Harden the existing media pipeline + direct inline Home edit affordances | 10 | Lowest regression risk; fixes mobile MIME, stale-revision and rate-limit friction while removing the ambiguous separate Home-image workflow |
| 2 | Replace media management with a new uploader | 7 | Could simplify UX but duplicates stable server/media-library behavior |
| 3 | Move all editing into Filament | 5 | Mature but violates the approved custom UI and is less friendly on phones |
| 4 | Client-only upload fixes | 4 | Browser-dependent and cannot be authoritative for upload safety |
| 5 | Accept raw originals and rely on CSS | 2 | Reintroduces slow media, inconsistent geometry and unsafe metadata assumptions |

Selected automatically: **#1**. Batch implementation: admin identity hydrates immediately after alias/email login; safe JPG/JPEG/PNG/WebP mobile inputs tolerate `image/jpg` or missing browser MIME while the server remains authoritative; an image-only 409 refreshes the exact product and retries once (never retries uncertain network/5xx outcomes); authenticated media allowance is 30/minute instead of 10; Home uploads are client-optimized and server-bounded; every managed Home image has an inline **Edit image** control after real admin login; quick uploads publish only to the current production/staging channel and refresh the visible Home image immediately.

Security keeps extension + MIME + decoded-content + size/dimension + authorization checks and application-generated filenames. Upload validation follows OWASP defense-in-depth guidance. The inline edit action follows direct-manipulation/visible-action usability guidance. Only focused media/login regressions should be run for this batch; do not expand visual test scope.

## Verified release closeout — shared lists, footer and account recovery, 2026-10-05

- Final UI sourcea0d0f4f40eb8260adc764a483aa40934ec719676 is deployed at Test29/root. FTP37351155272 PASS: QA111902081100 (26 focused frontend tests/type-check/build), upload111902623548, root111903658015. Backend6da413a PASS in CI37349066060 and Additive Deploy37349065618:72 focused tests/603 assertions, dependency checks, consistent private database snapshot and one create-only migration before guarded activation. No production customer/user deletion performed.
- Live browser: creating/copying a two-product short share reports Link copied. Browser clipboard read was empty, so a short-token recipient browser round-trip is NOT claimed. Independent production cookie sessions issue a54-character root link, resolve ordered22003/11001 and fetch both exact selected public products. Shared view was exercised using supported legacy v1 selector: it shows22003 then11001 after the recipient's own favorites are empty, independent of local wishlist. Test-only local selections were removed; original observed English locale restored. No raw share token saved in project files/docs/log summaries.
- Desktop1363x936 Persian/RTL proof confirms full footer brand in its own right-side column, outside Help and aligned with the four link columns; English layout was also observed. Legacy timestamp entry is normalized before hash history and links have no timestamp; final observed normal route is https://armaghantrading.com/#/favorites. Default images/real gallery behavior from the prior release remain preserved. Screenshot saved separately as armaghan-desktop-footer-1791222734534.jpg.
- Custom Users/Customers now expose backup-first delete, explicit saved-file acknowledgment, full-file checksum check, actor-bound expiring single-use receipt, encrypted database recovery, Undo and exact-original JSON import. Linked login/customer are archived together. Owner/self protected; other admins/reserved identities owner-only. Order history survives; sessions, reset tokens and Magic Links never revive after Undo. File import is same-database account recovery, not full disaster recovery. Isolated checks include forged backup rejection, stale linked-record detection, permission denial, preserved orders and revoked credentials.
- OPEN: real authenticated manager browser backup-download/delete/Undo/import acceptance (no real production row touched); actual phone acceptance and network/host latency diagnosis from the earlier media backlog. Guest/customer share TTL stays7/30days; permanent owner share-library UI was not selected. No TinyFish or broad suite. All requested capabilities are implemented and published; open items describe acceptance/optional scope, not missing code.

## Hash-history normalization — 2026-10-05

- Root/Test29 source9bea9dd passed FTP37350293553: QA111899206966, Test29 upload111899503287, root promotion111900412296. Live DOM confirms the shared-list recovery build, two selected cards and brand outside Help, aligned at the same desktop top as the link columns.
- Live verification exposed hash history capturing an old timestamp query before main cleans it. Normalize legacy entry timestamps in router/index.ts before creating hash history, so URLs/links stay clean and do not restore the query. Type-check/build PASS; no business/auth/schema change. This tiny final patch is queued for guarded release. Manager backup/download/delete/restore browser acceptance remains OPEN;72 focused backend tests and26 frontend tests passed. Independent production sessions resolve ordered22003/11001 and fetch both exact active product DTOs; link length54.

## Final startup correction for shared-list release — 2026-10-05

- Live cold navigation exposed a second forced full-page load on every ordinary entry until October12, with a timestamp query captured by navigation. Removed the repeated location.replace path; old timestamp URLs are still cleaned without reload and hash routes remain supported. UI revision now identifies the shared-lists/account-recovery build.
- Type-check/build and26 focused tests PASS after this source change. Main da95f8e UI release is still transferring; this final source/config release is serialized behind it. Backend remains successfully activated at6da413a. No extra schema or account-data mutation. Final root/browser verification remains PENDING.

## Shared lists, footer and account recovery — 2026-10-05 release

- Backend 6da413a38dea9a7952694fba14b3296648fcdb8c deployed successfully: Backend CI37349066060/job111895001567 PASS; Additive Deploy37349065618/job111895045557 PASS, 72 focused tests/603 assertions, dependency validation/audit, one create-only migration, consistent private database backup created, guarded activation/smoke and temporary cleanup PASS. No real account/customer was deleted. First candidate failed only on a transient newly-created test row's revision; the test now rereads persisted defaults.
- Existing production share issue/resolve already returned two ordered codes in independent sessions with a 54-character link. Recipient UI now retrieves selected product codes directly from the public catalog, preserving order and waiting for the actual products; it does not rely on device-local seeds/cache. Short 22-character tokens and old links remain compatible. Shared request helper coalesces first CSRF fetch and uses refreshed token after419; errors offer retry. Expiry stays guest7days/customer30days.
- Footer brand is outside the Help section. Desktop >=64rem uses a separate brand column aligned with the four link columns; smaller screens use a compact bottom row. No adjacent brand label.
- Custom Users/Customers adds backup-first delete, checksum verification, saved-file confirmation, database Undo and exact original JSON import. Customer/login delete together; order/history/credentials remain retained for recovery. Owner/self protected; other admin deletion/restore owner-only. Private JSON contains encrypted credential recovery material. Browser download must be confirmed by the manager; OS disk completion cannot be asserted programmatically.
- Local frontend: type-check/build and26 focused tests/9files PASS; essential frozen/editor/auth/share/root/FTP contracts PASS. UI Test29/root publication is PENDING in this commit. Authenticated backup-download/delete/restore browser acceptance remains OPEN; security/round-trip semantics are covered by isolated tests. No TinyFish or broad suite.

## Account sharing and recoverable deletion — implementation gate, 2026-10-05

- Existing production share issue/resolve verified with two independent cookie sessions: 54-character URL, ordered product codes11001/22003 returned. No raw token logged or persisted in project files. Recipient UI still depends on the local catalog; targeted public product-code filtering is added for the upcoming direct-fetch UI fix.
- Backend account deletion adds one create-only account_archives table. Backup preparation returns an encrypted recovery envelope and one-time 15-minute actor-bound receipt; deletion requires receipt, exact backup digest and explicit download confirmation. Linked customer/login records are hidden and disabled together, while IDs/order relations are retained. Protected owner/self remain undeletable; only primary owner manages other admins. Encrypted DB snapshot supports Undo and exact original JSON import. Old sessions/reset/magic credentials are revoked, including customer-session generation across Undo.
- Backend PHP is unavailable locally. Publication is gated by focused account/share/catalog/auth/customer/order tests in Backend CI and Additive Deploy, dependency checks and a consistent private SQLite snapshot. Deployment and authenticated browser acceptance are PENDING. No real customer/user deletion performed. UI work remains local until backend activation passes. No TinyFish or broad suite.

# Armaghan — Current Status

## Verified publication and focused live acceptance — 2026-10-05

- Source 9bfadb4566a9e14f6a0d65917f1ebd98bfa95b63 is published at root/Test29. FTP Deploy 37336127360 PASS: QA 111851295020, upload/HTTP checks 111851616862, guarded root promotion 111853272793. Seventeen focused release tests/type-check/build passed in CI; three additional product-card tests passed locally.
- Fresh live DOM revision is 2026-10-05-loading-specs-home-media. At viewport height 936px, first eight card images (rows starting at 410/896px) exist and ten farther cards have no image src; all 18 product cards have zero visible SmartImage SVG placeholders. Moving to card32003 activates its sub-32 fallback. Real media2 and media3 thumbnails decoded at 320px in this desktop session.
- Live product11001 specification sheet shows 2 fixed + 5 negotiable definitions; product32003 shows 2 fixed + 7 negotiable definitions, matching Test28. Screenshot of product11001 with real media and default-image neighboring cards saved separately. Loading fallback is additionally covered by the focused SmartImage test.
- Curl timing samples from this environment: TLS connection ~6.18s for root/static/media; root first byte 7.74s, static8.01s, media8.45s. Most measured delay occurs before TLS finishes; remaining response+network ~1.56–2.27s. This does not prove a host-only bottleneck or phone scroll speed. Initial entry+modulepreload JS is 338338 bytes (additional route chunks load on demand).
- OPEN: owner's real-mobile speed/pinch acceptance; isolated connection/host latency diagnosis; server taxonomy-definition provisioning if admin editing of restored default specifications is required; authenticated replacement-photo upload/publication acceptance for the new home shortcuts. No backend/schema change, no new supplied photo upload, no TinyFish, no broad suite.


## Loading, specifications and home media batch — 2026-10-05

- Implemented the owner's loading-image request: product cards use the chosen no-photo subcategory asset during real-photo loading and failure, with no visible generic SVG.
- Verified snapshot/test28-final supplies the same six subMeta specification groups. Live catalog returned specifications=[] for sampled products; empty remote arrays had erased the defaults. Empty/missing definitions now restore the Test28 group and remove stale empty cached values; nonempty server definitions/values remain authoritative. ProductDetailSheet also handles empty values safely. These are specification labels/classification, not invented product-specific values; server taxonomy-definition provisioning remains a follow-up if admin editing of defaults is needed.
- Product images share one IntersectionObserver and start only within 30% of viewport height above/below the screen. Margin is calculated in pixels because percentage rootMargin uses width. Product cards use full-image contain without an eager blurred background. The same local default displays until the real image load event. No new image-size change or original modification was needed.
- Catalog refreshes share in-flight work and reuse a successful result for 30 seconds. Admin saves bypass freshness and wait/refetch even during an existing request. Duplicate local-storage snapshots are skipped and storage errors cannot break browsing.
- All non-admin routes load on demand. VisualEditor loads only when enabled; product admin editor/manager load only when opened. Built main JS entry reduced from 593.69 kB/176.05 kB gzip to 261.76 kB/77.39 kB gzip; shared/route chunks are additional and this is not a total-transfer or phone-speed claim.
- Home visual editor now begins with eight localized image shortcuts. Selecting a panel or its text also exposes its image control. Existing HomeMediaPanel provides a prominent file picker and stored-image thumbnails, retains revision/auth validation and follows the editor's production/staging channel. No real authenticated image upload/publication was performed without a supplied replacement photo.
- Local essential validation PASS: type-check/build, 17 focused tests in 6 files, current editor/auth and guarded publication contracts, frozen snapshot guard and diff hygiene. No TinyFish or broad suite. Publication PASS in FTP workflow 37336127360; real mobile scrolling/pinch and actual host/network bottleneck acceptance remain OPEN.


## Lightweight card release closeout — 2026-10-05

- Owner requested no TinyFish, essential tests only, and verification before repeating work from another chat. These are now durable PROJECT-RULES 185–187 and root AGENTS instructions.
- Existing source commit 4c3950f52aff1091b4b0d507a69f6c63344eb865 already implements transparent previous/next/zoom controls with 2px icon shadow and 44px touch targets; smaller placeholders; and a roughly 10% smaller Producible pill. No duplicate UI implementation was needed in this run.
- Publication was the missing item. FTP runs 37315056108 and the first attempt of 37316797792 failed on host transfer timeouts. Re-ran only failed jobs of 37316797792: second attempt PASS, scoped Test29 upload and HTTP verification PASS, guarded root promotion PASS (root job 111820366059). QA already passed type-check/build, 9 focused frontend tests in 2 files, and essential publication contracts. No broad suite was rerun.
- Reproducible placeholders: 18 portrait WebP files at 480x720 total 165044 bytes; 18 landscape WebP files at 480x360 total 161220 bytes. Immutable source originals total 1541490 bytes and remain preserved. Representative old portrait paper-cut/11 was 59236 bytes; its new derivative is 7914 bytes.
- Remaining P0 is measured request latency and failed-thumbnail recovery, followed by owner real-mobile acceptance of all uploaded cards. This run sampled root/static-placeholder/media/catalog requests at about 8.9–10.3 seconds from the execution environment. That includes network/environment overhead and does not isolate host latency or prove user-device scrolling speed. Avoid a broad backend delivery refactor until the bottleneck is isolated.
- No TinyFish or visual/device test was used in this run. Existing owner-alias login/backend changes from the other chat were not modified; their CI and code deployment are already successful.


## Card gallery release evidence — 2026-10-05

- Standing owner authorization and lock retirement are merged in main (b48b647 / PR26). No shared repository lease is required. Keep ordinary Git conflict checks and guarded deployment serialization.
- Backend release b48b647: Backend CI 37309303415 and 37309471663 PASS, 130 tests / 1193 assertions; Backend Code Deploy 37309471757 PASS.
- Final UI release 1a11534018687e0fa367be6ea694a8aab5037442: FTP Deploy 37310838574 PASS, 31 publication contracts, 91 permanent frontend tests, type-check/build, Test29 upload/checksum and root promotion PASS. Prior FTP 37309471774 stopped before publication on obsolete no-PhotoSwipe contract; updated contracts require lazy loading, cleanup and contained responsive media. Intermediate publication 37309814913 PASS.
- Live root DOM confirms fresh /thumb?v=20261005-card-gallery-3 delivery candidates, zero image padding and contain fit. Card11001 Next changes media2 to media1. PhotoSwipe opens 2/6, real detail images decode (media1 1086x1448, media2 1023x1537 and landscape media6 1600x800), zoom toggle and close work. Screenshot evidence saved separately; actual mobile pinch/swipe acceptance remains OPEN.
- The browser test exposed a repeat-hydration failure not covered by the previous single-pass Proxy test. JSON-only catalog DTO cloning now handles nested proxies. Cached server URLs are immediately normalized to lightweight variants before network hydration, with server-only deduplication. Added permanent repeated-hydration and cached-gallery regression tests; an isolated real-public-catalog probe also passed and was removed rather than committed.
- Public thumbnail sample media2: WebP 320x481 / 11838 bytes / HTTP200. Public media10 thumbnail: HTTP200 /1220 bytes. This is transfer-size evidence, not a measured few-second user acceptance. Public requests showed 7.9–10.9-second latency and one 12-second timeout; some cloud-browser thumbnail attempts fell back. P0 OPEN: investigate host/media latency and failed-thumbnail recovery, verify all four uploaded-product cards from a cold real mobile session. Do not mark global speed/image acceptance complete.
- Completion sound: no task-completion sound control is exposed to this agent; plugin searches found no relevant notifier. No plugin installed and no audible alert claimed. User-facing notification configuration is Settings > Notifications; device sound control remains outside this execution surface.


## Standing owner authorization / lock retirement — 2026-10-05
Owner explicitly granted permanent permission for project changes and publication in GitHub repository motealle/armaghan, and abolished the shared repository write-lock protocol because work is now single-threaded under owner control. Root/backend AGENTS, PROJECT-RULES 64–74 and Copilot instructions are aligned. Prior lock/approval-blocker records are historical. Platform checks, secret protection, frozen versions and guarded host deployment remain unchanged. Card-gallery release is now authorized; backend CI and publication evidence are pending below.


## Product card performance and gallery — 2026-10-05

Owner explicitly authorized takeover of the same stopped run's lock. Base ae40af0. Prior claims of complete card acceptance are superseded by the owner's 80-second load report; actual device performance/visual acceptance remains OPEN.

Implemented: cards retain canonical server thumb/card/detail metadata and image dimensions; responsive srcset selects 320/800 WebP, detail is requested only after opening the viewer. Removed the eager CSS background-image from cards (it bypassed lazy image loading) and the padded edge-extend frame. Plain contain preserves both portrait and existing landscape garment silhouettes. Card arrows and horizontal swipe navigate real persisted media; PhotoSwipe is lazy-loaded for zoom/pinch, keyboard navigation and dismissal. Existing local media remains staged fallback only when no server media exists. No new dependency/schema change.

Missing legacy derivatives are generated once on the controlled media route using GD, source dimension bounds, nonblocking per-directory lock, transparent aspect-preserving resampling and atomic unique temporary files. Original remains untouched; generated flag recorded. Original fallback has a short cache lifetime rather than a year of immutable caching. New uploads already generate derivatives synchronously and now persist dimensions. Existing portrait guidance remains; old landscape photos are not rejected or destructively cropped.

Validation: local frontend type-check PASS, 89 unit tests across 20 files PASS, production build PASS, four relevant media source contracts PASS; backend verification is through existing CI gates before production activation (local PHP unavailable). Implementation commit f7ce17e is local only. Automatic approval review rejected pushing it to GitHub because external publication was not explicitly authorized. No remote implementation branch, merge or deployment was performed. Final follow-up: obtain explicit publication authorization, run Backend CI, then merge/deploy and measure production image size/time. Release/deploy and real-device acceptance must be reported separately; no promise of a measured sub-second or few-second production result until measured. Historical tests 01–28 untouched.

| Rank | Method | Score | Reason |
|---:|---|---:|---|
| 1 | Responsive variants + missing-derivative repair + existing PhotoSwipe | 10 | Addresses transfer size, eager backgrounds, framing and gestures together |
| 2 | Single resized image | 7 | Degrades detail zoom |
| 3 | Frame-only repair | 5 | Leaves heavy downloads |
| 4 | Increase timeout | 2 | Does not reduce transfer |
| 5 | Forced crop | 1 | Can cut the garment |

Selected 1. References: https://photoswipe.com/data-sources/ ; https://photoswipe.com/options/ ; https://spatie.be/docs/laravel-medialibrary/v11/converting-images/regenerating-images . Specialist terms: srcset (انتخاب اندازهٔ تصویر در مرورگر), derivative (نسخهٔ سبک ساخته‌شده از عکس), contain (نمایش کامل عکس بدون بریدن), pinch (بزرگ‌نمایی دو انگشتی), CI (آزمون خودکار پیش از انتشار).


## Product card media hotfix — 2026-10-05

- Root cause treated as a stale-client/state path rather than an upload failure: backend media routes already served real images, but product cards could continue using cached catalog data or a renderer state that had already fallen back to a placeholder.
- Catalog API fetches now use `cache: no-store` during the active healing window.
- Backend product-media URLs receive a deterministic release revision query (`v=20261005-card-hotfix-1`) so cached 404/old image responses cannot mask newly available media.
- ProductMediaCarousel remounts SmartImage when the canonical product image URL changes, clearing stale fallback state.
- Release commit `069b8d938c726884300342c069218bea21ffbd5f`; FTP Deploy `37297704339` PASS. QA: type-check PASS, 19 test files / 85 tests PASS, production build PASS, Test29 deploy PASS and root promotion PASS.
- No browser/TinyFish visual acceptance was performed. Owner screenshot of the affected product card is the visual acceptance source.

## P0 healing run — 2026-10-05
- Temporary manager aliases are time-boxed and map to the real owner/business-admin accounts; plaintext passwords are not stored in the repo. Laravel remember-login remains valid until explicit logout or owner revocation.
- Manager password setup accepts any non-empty confirmed value. Setup state moved to a dedicated additive table so production deployment no longer needs ALTER TABLE.
- Only one global logout control remains; tracking/drawer duplicates are removed.
- For one week, each fresh site visit performs one cache-busted reload before mounting, then cleans the query marker.
- Products page and live admin panel both use the canonical backend product manager/editor. The products page refreshes the backend catalog on entry so routed uploaded media replaces stale local placeholders.
- Visual acceptance is intentionally deferred to owner screenshots; no TinyFish/browser visual testing is used in this run.

## Admin UX / product editor batch — 2026-10-05

Home appearance editing is now home-only, while product management is products-page-only for a real server admin session. Both catalog and admin entry points reuse the canonical product editor/gallery. Product media management remains server-authoritative with real media cards, explicit unavailable state, selection, deletion, reorder and primary ordering. Home/product media delivery uses application-controlled routes.

Session reliability, stable Tracking copy, one-time setup behavior and duplicate-exit cleanup are included. Backend CI 37277405193 PASS: 129 tests / 1169 assertions. Visual acceptance is deferred to owner screenshots.

## P0 — Gallery Manager و ویرایش مدیر از صفحه محصولات — ۲۰۲۶-۱۰-۰۵

- علت واقعی placeholderهای گمراه‌کننده: API رسانه را داشت اما URLهای `/backend/storage/media/...` روی production پاسخ 404 می‌دادند. مسیر تحویل رسانه به route عمومی کنترل‌شده Laravel منتقل شد تا فایل thumb/card/detail از storage خصوصی برنامه stream شود و به symlink وب‌سرور وابسته نباشد.
- گالری مدیریت فقط به تعداد رسانه واقعی کارت می‌سازد؛ صفر رسانه یعنی empty-state. هر کارت عکس واقعی، checkbox، جابه‌جایی و برچسب تصویر اصلی دارد؛ خرابی فایل صریح نمایش داده می‌شود و قابل انتخاب/حذف است.
- حذف چندرسانه‌ای manager-only با revision و ownership check اضافه شد؛ stale revision و media خارجی رد می‌شوند.
- فقط session واقعی `admin.identity` روی صفحه محصولات دکمه ویرایش را فعال می‌کند. همان BackendProductEditor به شکل Bottom Sheet/AdaptivePanel باز می‌شود. backend row موجود با code دقیق ویرایش می‌شود و seed-only آینده با همان داده اولیه materialize می‌شود.
- CI شاخه `37256170956` PASS: backend 125 tests / 1132 assertions، Composer audit پاک؛ frontend 84 tests / 19 files، type-check و production build PASS. انتشار production هنوز باید بعد از merge تأیید شود.

## Product photo rescue release closeout - 2026-10-04
Runtime e939d62ee3dae57f34dd94082dffa3b9d5244cde verified: Backend CI 37230976144 PASS (124 tests, 1112 assertions); Backend Code Deploy 37230976112 PASS; FTP Deploy 37230976156 PASS including Test29 and root version 29 promotion. Automated/nonvisual verification only; real authenticated admin/device upload acceptance remains open.

## P0 — نجات مسیر عکس محصول — ۲۰۲۶-۱۰-۰۴

- انتخاب چندعکس، پیش‌نمایش و ارسال ترتیبی مقاوم پیاده شد؛ هر آپلود از revision تازه عکس قبلی استفاده می‌کند و شکست یک فایل، محصول یا آپلودهای تأییدشده را برنمی‌گرداند.
- عکس ورودی رابط تا ۲۰MB می‌تواند انتخاب شود و قبل از شبکه تا حداکثر ضلع ۱۹۲۰px بهینه می‌شود؛ سرور همچنان سقف ۸MB، MIME/محتوا/ابعاد، مجوز، rate limit و بازنویسی امن را اعمال می‌کند.
- خروجی سرور: master پاک‌سازی‌شده + WebP thumb 320/q72 + card 800/q78 + detail 1600/q82، بدون crop/upscale اجباری؛ رسانه قدیمی fallback امن دارد.
- Backend CI 37230605259 PASS. Frontend CI آزمایشی 37230693451 و 37230789948 PASS: type-check، 82 تست/18 فایل و production build. workflow موقت حذف شد.
- پذیرش واقعی مدیر/موبایل پس از deploy باز است.

## P0 — زیرساخت ورود OTP موبایل — ۲۰۲۶-۱۰-۰۴
پکیج `fouladgar/laravel-otp ^6.2` با lock تولیدشده واقعی Composer نصب و در `eace74da4a58c58703b58a8f36a586a5aa8ccdba` ادغام شد. نصب اولیه روی PHP 8.3 با Composer validate، migrate:fresh، کل تست‌های بک‌اند و audit موفق بود. Backend CI `37223470009` موفق؛ Backend Additive Deploy `37223470049` نیز نصب وابستگی، تست، ساخت vendor و انتشار واقعی روی هاست را با موفقیت کامل کرد. Backend Code Deploy به‌درستی به علت dependency drift از مسیر code-only عبور نکرد و FTP Deploy تغییری در UI/ریشه نداد. ورود پیامکی برای مشتری هنوز عمداً فعال نشده است: خرید/تنظیم سرویس SMS، API key و pattern، تغییر محدود هویت موبایل/ایمیل و مسیرهای request/verify OTP با rate limit و تست لازم است. OTP نباید در لاگ یا کد/ریپو ذخیره شود.

## P0 — Short WhatsApp FavoriteShare links — 2026-10-04
Owner-authorized takeover of stopped run `codex-20261004-short-favorite-share`. Selected design: new 22-character cryptographically random token (>128-bit entropy) plus `/#/s/<token>`; raw token remains hash-only in storage and fixed POST resolution remains unchanged. Historical 64-character tokens and `/#/favorites/share/<token>` routes stay compatible. Stale numbered-test share-path configuration is normalized to root short links. No schema/dependency change. Source commit `9e1631820006884aea08a6c06b1d7385d18e9555` is verified and released. Backend CI run 37221086606 PASS: 124 tests / 1107 assertions. Backend Code Deploy 37221086686 PASS: code-only activation, backup, no dependency/migration drift, live health/admin/catalog smokes PASS. FTP Deploy 37221086643 PASS: 80 frontend tests across 18 files, type-check/build, Test29 deployment verification and root version 29 promotion PASS. New shares use `/#/s/<22-char-token>`; historical 64-character `/#/favorites/share/<token>` links remain compatible.

تأیید نهایی انتشار این بچ: کد e6d0d9a49f8fae970cba653d08c450fa18e6ff92؛ اجرای37218127601 در همه مراحل آزمون، اتصال هاست، انتقال نسخه۲۹ و فعال‌سازی ریشه موفق شد. خواندن تازه ریشه و /t/29/ و فایل index-CehMWVjX.js همگی۲۰۰؛ برابر بایت‌به‌بایت با خروجی محلی آزموده‌شده، SHA256=a9ddd88291015d079e28a75dd837797647cde7d2833289fcfe884adbb8edaa6e. فایل فعال حاوی پیام‌های ارتباط مستقیم، شماره فروش و «ذخیره و ارسال عکس» است. هیچ درخواست خصوصی، ارسال واقعی پیام، تغییر حساب یا پایگاه داده در این بچ انجام نشد؛ پذیرش واقعی آپلود/دستگاهی همچنان باز است.

## ارتباط مستقیم مشتری و ورود با موبایل — ۲۰۲۶-۱۰-۰۴

دکمه پیاده، آزموده و منتشر شده؛ بررسی عمومی فعال موفق است. مبنا58f6a034676b908a51240e62002ce246a7869b94؛ قفلcodex-20261004-customer-direct-contact. کارت «ارتباط با مسئولان ارمغان» در حساب/پنل مشتری مستقل از ورود/محصول/سفارش، گفت‌وگوی خالی با شماره فروش موجود989933509793 باز می‌کند. لینک از سرویس مشترک ساخته می‌شود؛ متن، شناسه، مشخصات حساب/محصول/سفارش به واتساپ اضافه نمی‌شود. چهار زبان، عنوان و نام دسترس‌پذیر و حفاظت مرورگر مقصد رعایت شدند؛ پیام واقعی ارسال نشد. ۷۹ آزمون رابط در۱۸فایل، بررسی نوع‌ها، ساخت برنامه و۳۱بررسی انتشار موفق‌اند. پشتیبانی ابزار Vue (سازنده رابط) موجود به تنظیمات آزمون افزوده شد تا نمایش واقعی کارت در چهار زبان بررسی شود؛ وابستگی تازه‌ای نصب نشد.

آپلود عکس محصول قبلاً با انتشار4fad101/اجرای37184885632 تحویل شده است؛ انتخاب عکس سپس «ذخیره و ارسال عکس» برای مدیر کسب‌وکار فعال است. مشتری عادی اختیار ویرایش عکس کاتالوگ ندارد. آزمون خصوصی واقعی همچنان باز است.

ورود/ثبت‌نام با موبایل یا ایمیل هنوز فعال نیست. نقشه اجرایی docs/PHONE-OR-EMAIL-LOGIN.md اولویت بچ مستقل بعدی است: حساب اصلی با شماره یکتا/ایمیل اختیاری و رمز، بدون ایمیل صوری و وابستگی پیامک. users.email اکنون اجباری است؛ تغییر محدود ساختار و مسیر انتشار با پشتیبان و آزمون لازم است. شماره تماس فعلی به‌تنهایی شناسه ورود نیست. بازنشانی رمز/قطع نشست و سایر موارد پیشین باز می‌مانند. نسخه‌های۰۱–۲۸ و سرور/حساب‌ها در این بچ تغییر نکرده‌اند.


## آپلود فوری عکس محصول — ۲۰۲۶-۱۰-۰۴

تأیید نهایی: کد4fad101b82ecda95e55e8adecd1131e684cef166؛ اجرای37184885632 در آزمون، اتصال، انتقال نسخه۲۹ و فعال‌سازی ریشه موفق شد. فایل عمومی اصلی و /t/29/ هر دو index-RyIuwwOI.js را ارائه می‌دهند؛ برابر بایت‌به‌بایت با فایل آزموده‌شده، SHA256=c1941613bf40e3a73586b1b13aaecc5f64c7de0106409fbff5af3bd8afa5235f و شامل «ذخیره و ارسال عکس». دو تصویر ناقص نوزادی/بچگانه بازیابی و با اصل۱۰۰۰۷۶/۸۸۸۰۵بایتی برابرند. ۱۱۲ فایل عمومی برابر بدون بازفرستادن حفظ شدند. ۷۴ آزمون رابط،۴ آزمون بازیابی و۳۱ بررسی انتشار موفق‌اند. پذیرش واقعی با حساب مدیر/گوشی همچنان باز است. هیچ آزمون خصوصی تولیدی در این ران اجرا نشد.

اصلاح تکمیلی پس از شکست37184397000: تطبیق بایت‌به‌بایت فایل عمومی با خروجی ساخت پیش از ارسال؛ تنها فایل متفاوت ارسال می‌شود. فایل متفاوت با نام موقت ارسال و بعد از تکمیل با همان روش جایگزینی اتمی ریشه تغییر نام می‌یابد. تصویر نوزادی بازیابی و با اصل۱۰۰۰۷۶بایتی برابر شد؛ تصویر بچگانه هم باید پس از انتشار بررسی شود. ۴ آزمون بازیابی/تطبیق و۳۱ بررسی انتشار موفق‌اند. انتشار همچنان در انتظار تأیید است.

انتقال اولیه و تکرار آن در اجرای37184108039 بر اثر TimeoutError در ارسال فایل ثابت متوقف شدند؛ فعال‌سازی ریشه انجام نشد. اصلاح بازیابی محدود انتقال: حداکثر۳ تلاش، اتصال تازه، بازکردن فایل از بایت صفر، مهلت۶۰ثانیه؛ خطای مجوز دوباره امتحان نمی‌شود. ۳ آزمون بازیابی و مجموع۳۱ بررسی انتشار موفق شدند. انتشار اصلاح در انتظار تأیید است.

| رتبه | روش انتقال | امتیاز | دلیل |
|---:|---|---:|---|
| ۱ | تلاش محدود با اتصال تازه و بازفرستادن کامل فایل ثابت | ۱۰ | بازیابی فایل ناقص بدون تغییر دامنه |
| ۲ | افزایش مهلت تنها | ۷ | اتصال خراب را درمان نمی‌کند |
| ۳ | تکرار کل انتشار | ۵ | دو بار در همان نقطه شکست خورد |
| ۴ | انتقال دستی فایل‌های منتخب | ۳ | احتمال جاافتادن فایل و فقدان تطبیق |
| ۵ | اعلام انتشار پیش از تکمیل | ۰ | خلاف شواهد |

ادامه حساب‌ها: CustomerSession فعلاً فقط شناسه مشتری را نگه می‌دارد؛ اصلاح قطع نشست باید ورود رمزی، گوگل و لینک ورود را پوشش دهد، حفظ سوابق/هویت و مرز حساب مدیر رعایت شود، و آزمون‌های نشست قدیمی به قرارداد تازه به‌روز شوند. این تحلیل انجام شد؛ بازنشانی رمز هنوز پیاده نشده است.

پیاده‌سازی، آزمون و انتشار تأیید شدند. انتخاب عکس برای محصول تازه و فرم تغییرکرده فعال است. عکس تنها با دکمه صریح «ذخیره و ارسال عکس» ارسال می‌شود؛ ابتدا محصول ذخیره شده و شناسه/نسخه پاسخ سرور برای ارسال عکس استفاده می‌شود. خطای ذخیره مانع ارسال عکس است؛ خطای عکس پس از ذخیره، محصول موجود و فایل انتخابی را نگه می‌دارد. نتیجه نامشخص همچنان ارسال مجدد را مسدود می‌کند. عکس انتخابی بدون ارسال با تأیید خروج حفاظت می‌شود؛ حذف انتخاب ممکن است. محدودیت شش عکس، هشت مگابایت، نوع/ابعاد/محتوا و پاکسازی سرور تغییر نکرده‌اند.

۷۴ آزمون رابط در ۱۷ فایل، بررسی نوع‌ها، ساخت برنامه و ۳۰ بررسی انتشار موفق‌اند. آزمون واقعی با حساب مدیر و گوشی هنوز باز است؛ ادعای بدون نقص یا پذیرش خصوصی نداریم. تغییر فقط رابط نسخه۲۹ و انتخاب ریشه است، سرور/داده/نسخه‌های۰۱–۲۸ تغییر نکردند. بعد از تأیید انتشار، اولویت بعدی بازنشانی امن رمز و قطع نشست‌های قبلی است؛ زمان‌بندی تازه ایجاد نشده.

| رتبه | روش | امتیاز | دلیل |
|---:|---|---:|---|
| ۱ | انتخاب عکس و ذخیره/ارسال صریح ترتیبی | ۱۰ | ساده، استفاده از مسیر موجود، بازیابی مرحله‌ای |
| ۲ | ذخیره جدا و انتخاب بعدی | ۷ | امن ولی مسیر فعلی مبهم |
| ۳ | ذخیره خودکار هنگام انتخاب | ۵ | ذخیره ناخواسته فرم ناقص |
| ۴ | مسیر آپلود موازی | ۳ | پیچیدگی و ذخیره‌ساز موازی |
| ۵ | عکس صرفاً مرورگری | ۱ | ناپایدار و فاقد انتشار |

انتخاب: گزینه۱. منبع بررسی امنیت: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html .


تأیید انتشار: ثبت کد `8639b3e37944f8c2147f02e26414ca57b507ce10`؛ اجرای انتشار `37173258992` در همه مراحل آزمون، اتصال هاست، انتقال نسخه ۲۹ و فعال‌سازی ریشه موفق شد. خواندن تازه صفحه اصلی و `/t/29/` و فایل فعال `index-D5M8Xq_T.js` همگی پاسخ ۲۰۰؛ اثرانگشت فایل هر دو مسیر `0645b5f6328f8e31f6df1e7d629928e4ea37b3006ddfe53c2e5d0a3c323b2a83` و شامل پیام‌ها/حفاظت تازه است. عکس هیرو ۱۶۱۹۹۰ بایت و اثرانگشت تأییدشده قبلی حفظ شده است.

مرز تأیید: بررسی خودکار مجوز، دریافت نتیجه بررسی مسیرهای خصوصی مدیریت را به دلیل احتمال دسترسی به اطلاعات کاربران/مشتریان رد کرد؛ درخواست تکرار نشد. تأیید این ران از آزمون‌های مستقل و فایل‌های عمومی حاصل شده و پذیرش خصوصی/دستگاهی باز است. هشدار خروج مرورگر در بسته‌شدن اجباری برنامه روی موبایل تضمین ندارد؛ این بچ ذخیره خودکار پیش‌نویس ایجاد نکرد. منابع رسمی بررسی روش: https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event و https://developer.mozilla.org/en-US/docs/Glossary/Idempotent .

## ران دستی: اطمینان‌پذیری فرم محصول — ۲۰۲۶-۱۰-۰۴

انجام‌شده و منتشرشده؛ آزمون محلی و بررسی فایل عمومی فعال تأیید شد. مبنا: `43c9e46b8cb021e3872176dd91e537172e7a754e`؛ قفل مشترک: `codex-20261004-manual-product-reliability`. این ران زمان‌بندی تازه ایجاد نکرد.

- تغییرات فرم محصول موجود و محصول تازه با تأیید صریح کنار گذاشته می‌شوند؛ ادامه ویرایش، ورودی را حفظ می‌کند. بستن یا جابه‌جایی مسیر هنگام درخواست جاری مسدود است؛ خروج از صفحه با ورودی ذخیره‌نشده هشدار مرورگر دارد.
- خطای کد تکراری/نامعتبر، زیردسته، مشخصات، عکس و محدودیت درخواست، پیام چهارزبانه مشخص دارد. فقط نام فیلدهای خطا از سرور گرفته می‌شود؛ متن خام خطا یا مقادیر ارسال‌شده نمایش داده نمی‌شوند.
- پاسخ نامشخص شبکه/خطای سرور یا تعارض نسخه، ارسال مجدد در همان فرم را می‌بندد. ابتدا باید فرم بسته و فهرست تازه دریافت شود؛ درخواست عکس خودکار تکرار نمی‌شود. خطای اعتبارسنجی ورودی را نگه می‌دارد و اصلاح و تلاش دوباره مجاز است.
- ۶۸ آزمون رابط در ۱۶ فایل، بررسی نوع‌ها، ساخت برنامه و ۳۰ بررسی انتشار موفق‌اند. آزمون‌های تازه حفظ ورودی، تغییر مشخصات تو‌در‌تو، جلوگیری از بستن حین ذخیره، خطاهای مشخص، پالایش نام فیلدها و عدم تکرار آپلود نامشخص را پوشش می‌دهند.
- سرور، ساختار پایگاه داده، ورود، عکس‌های واقعی مشتری و نسخه‌های ۰۱ تا ۲۸ تغییر نکردند. انتخاب ریشه همچنان ۲۹ است. آزمون با حساب واقعی و پذیرش بصری همچنان باز است.

ادامه: بچ مستقل حساب‌ها برای بازنشانی رمز و قطع نشست‌های قبلی؛ سپس حذف با حفظ سوابق، تنظیمات مشترک واتساپ/ظاهر، فاکتور و رسید، ایمیل و پشتیبان رمزگذاری‌شده فایل‌ها. قطع نشست مشتری باید مسیر اختصاصی ورود مشتری را نیز پوشش دهد؛ استفاده صرف از خروج نشست معمول مدیر کافی نیست. شرط تأیید سطح مدل نباید به جای انجام کار دستی، مانع مصنوعی شود؛ محدودیت واقعی ابزار صادقانه گزارش می‌شود.

## Urgent presentation and offline customer login — 2026-10-03

DONE and live. Baseline6d67ffca26a70a55e3834942ef1908c7b8b4d83b; lease codex-20261003-hero-fit-customer-account. Customer supersedes earlier bare-gold/shadow/outline choice: gold text on centered navy #101a44 oval, no stroke/shadow, same typography as category titles. Main single-hero uses actual loaded image aspect ratio with auto height/min-height0 and contain; removes fixed-height/blur letterboxing for approved1672×941 image while preserving composition and caption/carousel. Intrinsic geometry is opt-in to SmartImage; other images unchanged. Production wizard category numbers01–03 and subcategory codes now obey existing default-false appearance flags; unnumbered grid uses one column. Explicit admin re-enabling remains possible. Saved published appearance overrides and device/visual acceptance must be assessed separately; no screenshot was supplied this run.

Rollout guard: dedicated POST /api/admin/customers/{customer}/account rejects absent old route rather than silently creating a new CRM record. UI shows action only for explicit server has_account=false; role/active/customer_id forged fields prohibited on dedicated route. Initial Backend CI37148102656 failed two new-test assertions (singular activity_log table and database-default refresh in test revision); no code deployment accepted. Tests corrected to use canonical fresh snapshot; dedicated route guest/customer/disabled-admin/forgery coverage added.

New canonical capability: custom Customers directory offers Create login account on active CRM-only rows. Explicit name/email/per-account initial password+confirmation and identity/access acknowledgement; one atomic server transaction creates a customer-role login and links the same customer ID, preserving company/contact/priority/notes/direct-link settings, orders, tags and history. Locked customer row must still be active/unlinked and match canonical revision; fresh active admin, reserved Google mailboxes, customer-only role and active-account requirements enforced. Existing linked identities can never be reassigned, even by technical manager; existing-login merging/relinking stays OPEN. No new schema/dependency or duplicate Customer. Audit stores IDs/initialized-field names only, not password/email payload; password is hashed, no invented verification. Admin directory adds private has_account field; no customer/public response expansion. Modal clears secrets on close/success, reloads actual records after success. Existing direct-link/session policies unchanged; this is not existing-account password reset or session-revocation completion.

Local Vue61tests/15files/type-check/build and30 current release/source/frozen/media/root checks PASS. Verified release: Backend CI37148369640 SUCCESS,123tests/1104assertions, strict Composer validation/dependency audit/secret hygiene PASS. Backend CodeDeploy37148369841 SUCCESS with guarded code-only activation/health/cleanup; no migrations/dependency changes. First FTP37148102694 and final FTP37148369664 SUCCESS (QA, smoke, scoped Test29/checksums and guarded root promotion). Fresh root and /t/29/ both200 reference index-DkHodfID.js / index-CjtaQLXW.css; fetched assets200 contain intrinsic image ratio, wizard appearance flags, navy status pill and dedicated account route/strict has_account=false rollout guard. Default #ffb514 on #101a44 contrast9.47:1. Live backend/up200; CSRF-valid guest POST to new customer account route401. Actual authenticated owner/device/visual acceptance stays OPEN. New focused tests cover no duplicate/history loss, actual password login to same customer and own orders, private-note omission, stale/inactive/missing/already-linked target rollback, reserved identity/role/password/missing revision/email duplication and secret-free audit. No live customer/account/password/email/order records mutated for testing. Root29 selector revision refreshed; frozen01–28 preserved. Backend guarded code-only lane; no deployed migration changes.

Backlog progress: offline CRM→NEW login creation implemented; persistent tags/specifications/manual timeline/product photos/codes already DONE. Existing account merge/association needs explicit safe identity proof and dependency policy, remains OPEN. Next: secure existing-account reset/session revocation, dependency-safe bulk deletion; titled WhatsApp/shared settings; customer invoice/receipt self-service/confirmed-quote corrections; configured mail, encrypted private-media backup/recovery and authenticated owner/customer/mobile acceptance. Do not claim complete project delivery or visual acceptance from automated/source checks.

## Panel entry and technical-manager label — 2026-10-03

DONE and live. Baseline f5e1df68feb93eb32b4cee7289d4f13bed10af88; lease codex-20261003-panel-entry. Custom live overview is now enabled and is the initial panel: shortcuts open the existing canonical users/customers/products/orders/content/languages/appearance surfaces; no prototype statistics or data are presented. Overview explains product photo/code and home-image edit paths. Existing product gallery file chooser remains visible, keyboard accessible, disabled before product save/during dirty changes/upload/at six-file limit; existing reason and limits plus current image count make readiness visible. Upload API/validation/storage/order stay unchanged. Technical manager replaces Primary owner display and help in four languages; primary-owner authorization/reserved-email protections are unchanged. Own-password link remains deliberate account-security surface, not ordinary Filament fallback. No claim that unimplemented bulk reset/delete/mail/shared settings are enabled.

Local Vue61tests/15files, type-check/build and30 current FTP release contracts PASS. Broader exploratory38-script sweep finds four historical Test27/28 auth/editor checks failing on both prior source and this source because they expect replaced login methods/old write namespaces; these are not current release gates and frozen files were not altered. No backend code/schema changes or live private record/password/email test mutations. Root remains29; independent root revision refreshed; tests01–28 preserved. Authenticated owner upload/navigation/mobile acceptance OPEN.

Verified publication: FTP37144966954 SUCCESS (QA, smoke, scoped Test29 transfer/checksums and guarded root promotion). Fresh root and /t/29/ HTTP200 both reference index-CXQgRmRZ.js / index-D5CM7Q1N.css; fetched assets200, JS contains Technical manager Persian label, overview help and gallery count. Backend/up200; guest products/customers/users401. Actual authenticated upload/navigation and visual acceptance remain OPEN.

Delivery estimate:4–6 focused runs for agreed core workflow,6–8 for all recorded requirements including final acceptance, conditional on configured mail and actual owner/customer validation. Ordered remaining batches: secure existing-account reset/session revocation and dependency-safe bulk removal; CRM/login association and titled WhatsApp contacts/protected admin numbers; customer invoice acceptance/receipt and confirmed-quote correction; configured per-recipient mail and shared appearance settings; encrypted private media backup/recovery and end-to-end acceptance. Product photos/codes, canonical specification schema/values, persistent tags and manual staff timeline/quotes/documents already connected, do not rebuild. This batch fixes the reproducible disabled overview and upload discoverability; unspecified further broken links require actual failing path or authenticated observation rather than speculative enabling.

## Verified customer hero and bulk tags release — 2026-10-03

DONE and live. Implementation340ffa45838a1db2b25342af2942054cd675fd2f; baselinea0102b1; lease codex-20261003-approved-hero-tags. Exact supplied Persian slogan «ارمغان ، تحفه‌ای که مسیرِ مهارت تا شایستگی را پیموده» and client image1000227542 are current single-hero defaults; equivalent Arabic/English/Sorani captions, full uncropped1672×941 foreground with ambient background, same compact mobile height. Local metadata-free WebP161990bytes; SHA256c1c3030fcb420ec5d26e1c1b8208db8cde9d0b78e7ea91bd0a3fcfb1a34a6ccf verified byte-for-byte from live image. Text remains canonical editor/Home Content editable and published Home Media can replace image. Public production texts/images were empty before release; no host-managed choice overwritten. Prior image/carousel retained, frozen01–28 untouched, root29.

Persistent private tags now connected in custom Products/Customers/Users: select one or many, add/remove/replace with count and replacement warning; tags show beside name/code after server reload.10tags perrecord,40chars pertag,100targets; plain multilingual labels, case-insensitive dedup/removal. Canonical Eloquent polymorphic tag record, no public/customer resource exposure. Core revision includes tag values; conflicts/missing targets/permissions/overflow roll back all writes and audit. Protected primary-owner account and actor excluded from user bulk; business admins cannot tag admin/reserved users or owner-linked CRM. Activity audit records mode/count without labels. No live account/password/private-data/email mutations used for tests.

Verification: Backend CI37142660696 SUCCESS,119tests/1057assertions, strict Composer validation, locked dependency audit and secret hygiene. Backend Additive37142660766 SUCCESS: consistent private SQLite backup before new create-only admin_record_tags table, guarded activation, health and cleanup; paired CodeDeploy37142660728 correctly skips migration-bearing release. Frontend61tests/type-check/build and30 source/frozen/media/root contracts PASS. FTP37142660724 SUCCESS: scoped Test29 upload/checksums then independent root promotion. Fresh root and /t/29/ both200 reference index-Cma20lYb.js / index-vxUVRJfx.css; fetched JS200 contains image path, exact Persian caption and bulk-tags endpoint; image200 has matching approved checksum. Backend/up200; guest users/customers/products directories401. Actual authenticated owner/device/visual acceptance stays OPEN, not inferred from automated tests.

NEXT bounded batches: safe bulk deletion/history policy (including owned tag-row cleanup on any permitted hard delete); secure existing-account reset/session revocation; configured per-recipient mail; CRM/login association; titled shared WhatsApp contacts/default and protected admin numbers; shared device appearance; private media encrypted backup/recovery; customer invoice acceptance/receipt self-service. Persistent tags and canonical product specifications are DONE, do not queue as disconnected again.

## Approved hero and persistent bulk tags — 2026-10-03

IMPLEMENTED, remote verification/publication pending. Lease codex-20261003-approved-hero-tags; baselinea0102b1. Exact customer slogan and supplied image1000227542 adopted as current single-hero defaults; four-language motto, full image contain with ambient backdrop, compact height preserved,161990byte metadata-free WebP. Caption remains editable, uploaded published hero media remains authoritative; production published texts/images were empty before release. Asset evidence docs/TEST29-CUSTOMER-HERO.md. No Test26 original replacement/frozen folder writes.

Custom Users/Customers/Products selection adds persistent private tags with add/remove/replace confirmation, row display,10tags×40chars,100items, plain multilingual labels and case-insensitive deduplication/removal. Canonical Eloquent polymorphic admin_record_tags table is a new create-only migration; consistent private SQLite snapshot required before guarded additive activation. No public/customer tag exposure. All records validated under transaction, same resource revision covers core/media/schema/tags, conflicts/permission/missing records roll back every write/audit. Primary-owner account and actor cannot be bulk tagged; ordinary admins cannot tag admin/reserved accounts or protected owner-linked CRM rows. Audit metadata contains mode/count, no labels.

Local frontend61 tests/type-check/build and30 source/frozen/media/root contracts PASS before final translation polish; remote backend/additive/FTP pending. Focused tests: all three domains persistence, add/dedup/remove/replace/clear, directory display/public omission, stale tag/core/status revisions, atomic rollback, bounds and owner/actor/auth boundaries. No real private records/passwords/emails changed to test. Remaining: safe bulk deletion/history policy, secure per-user reset/session revocation, configured recipient mail; CRM account association, titled WhatsApp settings, shared device preferences, private-media backup/recovery and customer invoice/receipt self-service. Persistent tags no longer an unconnected domain after verified deployment. Actual authenticated/device acceptance OPEN; active/root29; frozen01–28 retained.

## Verified canonical specifications closeout — 2026-10-03

Implementation c33fb1e71f63a00a5a11ce46a39087f55a83a033; final UI refinement2203987c0f99679ee0998cd44f89b0408ad1a41a. Lease codex-20261003-product-specifications; baseline440dfd4. DONE: custom Products→Subcategory specifications for four-language labels, fixed/negotiable type, display order and automatically generated immutable keys; explicit category-wide acknowledgement, revision conflict, atomic audit, existing definitions/values preserved. Custom Product edit/create now saves canonical values with category ownership, duplicate/plain-text/length validation, transaction rollback, omitted-value preservation and explicit empty clearing. Schema/value/gallery changes invalidate stale product revisions; specified products cannot silently switch taxonomy.

Public catalog and customer detail now show actual allowlisted specification labels/types/values. Explicit empty canonical schemas remain empty, never guessed from prototype defaults. Current live catalog first product has no specification definitions; the administrator must define them through the new category editor before values can be entered. No fixtures are inserted into production. During mixed-version rollout only absent API fields retain old fallback. Production wizard reads hydrated catalog rather than static product fixtures. Fixed means fixed for negotiation, not mandatory data entry.

Verified Backend CI37131839391 SUCCESS:115 tests/1004assertions, strict Composer validation, locked dependency audit and secret hygiene PASS. Backend CodeDeploy37131839432 SUCCESS: guarded code-only activation, health/resource checks, cleanup; no schema/dependency migration required. Local frontend61 tests/type-check/build and30 source/release contracts PASS. Live /backend/up200, catalog200 includes specifications, guest admin taxonomy401. Initial FTP37131839396 SUCCESS; final UI FTP37131937856 SUCCESS including scoped Test29 upload and checksum validation. Final selector/root promotion FTP37132295602 SUCCESS. Fresh root and /t/29/ both HTTP200 and reference index-DPYRUkX8.js / index-CaVA_85k.css; both assets200 and JS contains canonical schema/value UI plus automatic internal keys. Final nonvisual release verification PASS. Authenticated owner/device/visual acceptance remains OPEN; no live accounts/passwords/emails/private rows changed for tests.

NEXT: safe bulk deletion/history policy, persistent tags, secure existing-account reset/session revocation and configured recipient mail; CRM/login association; titled shared WhatsApp contacts/default and protected admin numbers; shared per-device preferences; private media off-host backup/recovery and customer invoice/receipt self-service. Product specifications VALUE and SCHEMA editing are now implemented and must not be queued as unconnected again. Tests01–28 frozen; active/root29 preserved.

## Canonical specification management — 2026-10-03

IMPLEMENTED, CI/deployment pending. Lease codex-20261003-product-specifications; baseline440dfd4. Bounded next batch: preserve custom Vue tables/forms; Product edit now uses actual subcategory specification definitions and individual values. Create/update validates at most100 distinct owned definitions, plain text1000chars; omitted values preserved, explicit empty clears only that value. Core fields + specification values save atomically, with revision including schema/values/gallery; existing specified products cannot silently change taxonomy. Activity metadata excludes values.

Custom Products→Subcategory specifications adds labels in four languages, immutable machine key, fixed/negotiable type and display order. Explicit shared-category acknowledgement, checksum conflict and transaction; existing definitions/values cannot be dropped or keys reassigned. No guessed fixtures, browser-local specification writes, schema migrations or new dependencies. No mandatory-value rule inferred from locked: locked means fixed for customer negotiation, not required data entry. Public catalog exposes allowlisted labels/types/values, customer detail displays actual values, production wizard reads hydrated catalog rather than static prototype products. Missing old API field keeps rollout fallback; explicit empty canonical schema stays empty.

Local frontend61 tests/type-check/build and30 source/release contracts PASS; remote backend CI/deploy pending. Backend focused cases cover cross-category/duplicate/HTML/length rejection, rollback, omission/clear, stale schema/value conflicts, create/move and shared schema retention/auth. Authenticated owner/device acceptance remains OPEN. Remaining P1: bulk deletion/reset/tags/mail; CRM account association; titled WhatsApp settings; shared device appearance; private media backup/recovery; customer invoice/receipt self-service. No live account/password/mail/private-data test mutations. Tests01–28 frozen, root29.

## Verified footer and business workflow closeout — 2026-10-03

Current implementation: backend46efd38d7608544491a173edfc5c3d59c418f49e; final frontendad1bac9310e3c1f30eecb98f66aa0d254ae2e31c. Lease codex-20261003-footer-followthrough; baseline34c95b7. Supplied footer and both follow-up share screenshots inspected. No frozen01–28 mutations; active/root29 preserved.

DONE this run: (1) structural compact footer/logo inside help column, single navigation clearance and full-height category image; (2) eight homepage image slots with owned validated uploads, preview, retained history, independent staging/root publish and default restoration; (3) Home Content form and visual-editor text aliases synchronized, three capability headings/descriptions included, internal field-code clutter removed; (4) scoped server retry key for repeat-safe order registration; (5) bounded line items, quantity, optional product code and exact six-currency quote totals/adjustments; (6) private invoice/receipt upload and guarded downloads, explicit customer visibility; (7) reasoned manual stage corrections, payment gates, owner-only terminal reopening; (8) urgent wishlist new-link issue fixed to stable root despite stale Test27 host setting, same ordered active selection resolves without owner identity; (9) current/handoff/backlog synchronized. Older shares already addressed to frozenTest27 must be reissued from current root; no frozen-folder rewrite or host-routing overwrite performed.

Backend CI37127752123 SUCCESS:112 tests/948assertions, strict Composer/audit/secret checks PASS. Backend Additive37127177439 and37127752119 SUCCESS, consistent private database snapshots before create-only request-key/quote tables, activation/health/cleanup; CodeDeploy paired runs correctly guard-skip migration-bearing commits. Earlier HomeMedia partial-model URL-appender error stopped CI/additive before deploy and is fixed by allowlisted persisted revision fields. Local Vue60 tests/type-check/build and30 source/release checks PASS. FTP37127988304 SUCCESS: QA, scoped Test29 upload, byte/checksum verification and guarded root promotion. Fresh root and /t/29/ HTTP200 both reference index-BXmZQIYx.js / index-C0snbSgC.css; both asset files HTTP200 and contain home upload/quote/documents/manual correction/root-share wiring and footer/banner geometry. Live backend/up200, public home-media200, guest admin home-media and both order endpoints401. Earlier transient HTTP timeouts were retried successfully; no authenticated acceptance inferred. No private live rows/payments/passwords/emails manipulated as test data.

OPEN next batches, in priority order: P1 safe bulk deletion/dependency policy, secure per-user password reset with session revocation, persistent tags and configured per-recipient mail; P1 canonical specification editing and offline CRM/login association; P1 shared titled WhatsApp contacts/default selection and per-admin protected settings; P1 shared device appearance controls; P1 private media off-host encrypted backup/recovery plus safe unpublished history cleanup; P1 customer invoice acceptance/receipt self-service, corrections to confirmed quotes and notifications as required. No automatic bank reconciliation, fiscal invoice generation, currency conversion, inventory reservation or generic accounting completeness claim. Authenticated real owner/customer end-to-end, real uploads and mobile/desktop visual acceptance remain OPEN. New user request does not authorize testing with other live accounts or sending test mail.


## Order commercial details, private files and audited corrections — 2026-10-03

IMPLEMENTED/PUBLICATION PENDING: create-only order_quotes table; up to50 rows with optional existing product code, plain description, positive bounded integer quantity and integer minor-unit price. Supported IRR/IRT/USD/EUR/IQD/AED; exact integer totals plus bounded shipping/tax/discount, reject negative total. Custom Vue form accepts decimal currency prices, lexical minor-unit conversion, note and revision; quote drafts withheld from customer until manual invoice confirmation. Confirmed invoice and terminal order quote details locked, no stock reservation/bank reconciliation/fiscal PDF generation. Admin can attach up to12 PDF/JPG/PNG/WebP files8MiB; MIME/PDF-header or image decode/pixel checks, metadata-stripped images, Spatie media on local PRIVATE disk at media/orders/<id>. Customer file visibility explicit, download only guarded own-order route, other customers404, protected owner guard, attachment disposition/nosniff/no-store; no static public/private path leak. Original files retained, no deletion. Staff receipt upload and manually confirmed deposit remain separate operations. No automatic customer upload/approval of invoice or banking claim.

Manual stage_correction requires reason>=10chars and preserves invoice/deposit gates; ordinary administrators can correct nonterminal state. Only verified primary owner can reopen terminal cancelled/delivered state. Timeline highlights observed events/current stage rather than assuming every skipped stage happened. Per-order events/activity audit preserved; optimistic conflict checks include quote/media state. Product/customer ownership protection unchanged. Local frontend60/type-check/build and30 source checks PASS; new backend tests cover amounts, confirmed-lock, draft privacy, private document visibility/ownership, correction and owner-only reopen. Additive lane snapshot/migration and runtime acceptance pending. Remaining broader admin gaps: bulk delete/reset/mail/tags, specification editor, shared titled WhatsApp/device settings; customer invoice/receipt self-service, automatic notifications and authenticated/mobile acceptance OPEN.

## Urgent wishlist share correction — 2026-10-03

P0 added during active run: owner root wishlist share opened frozen Test27 and reported invalid. Backend default and fallback now root /#/favorites/share/<token>; historical host override /t/01–28 is normalized to root without modifying frozen assets. Frontend also validates issued token fragment and normalizes root during server rollout. Existing persisted token resolves via authorized-neutral POST to the same ordered active product selection; personal identity stays omitted. Expiry/revocation rules unchanged. Tests cover stale Test27 config plus exact root URL and selection resolution. Reissue links from current root; old frozen entry is not rewritten. Home media initialCI37126932504 failed because partial Spatie models serialized URL appenders with absent disk; revision now maps allowlisted persisted fields only. Additive37126932515 stopped before production migration; undeployed create-only migration release comment retriggers guarded lane. Source/CI/publication pending fix.

## Homepage media and repeat-safe order submission — 2026-10-03

IN PROGRESS: custom Content & images includes8 allowlisted slots, decoded/metadata-stripped JPG/PNG/WebP uploads8MiB/5000px; canonical existing StyleProfile Spatie media, public media/home/<id>,64-file retained history bound. Upload remains unpublished; independent staging/production publication with revision conflicts, owned media IDs and no duplicate targets. Choosing default restores static local media; old uploaded media retained for rollback. Home resolves only published URLs; no browser-only image state or arbitrary paths/HTML. Content tab links existing visual editor. Scoped UUID+payload hash prevents order retry duplication; pending UUID retained in namespaced session storage across reload/network errors, removed only after success. New create-only key table requires guarded additive snapshot lane; old clients without key remain compatible. Production deployment/CI pending. Remaining financial detail/private attachments/manual corrections/bulk reset-delete-mail-tags/specification/WhatsApp/device settings remain OPEN.

## Footer correction and remaining integration batches — 2026-10-03

Lease codex-20261003-footer-followthrough; baseline34c95b7. Supplied screenshot shows separate full-width logo row plus duplicated bottom-nav clearance and banner min-height larger than image height. Selected structural flow fix (10) over blanket shrinking (7), gap-only (6), absolute positioning (3), hiding content (1). Footer logo remains6.9rem but moves inside help column; footer navigation clearance is owned by main content only; category photo fills the entire explicitly bounded banner height. Frozen01–28 unchanged, root remains29. Local build/type-check/60 tests PASS; publication in progress, visual/device acceptance OPEN.

Ordered followthrough: footer/banner geometry; homepage media upload/publishing; clear content-edit entry; repeat-safe order registration; structured order lines/quantity/prices/currency; private invoice/receipt attachments; audited manual stage correction; remaining custom management capabilities and account protections; end-to-end acceptance/documentation. Product photos/content/translation editing and manual timeline already implemented; do not rebuild these. Homepage shared media, bulk delete/reset/mail/tags, product specifications and shared titled WhatsApp/device settings remain real gaps, not delivered by enabling prototype links. No production data/password/email mutation for tests.

## Customer feedback: compact storefront and manual order tracking — 2026-10-03

Baseline9b7f0a72709994979bac81ddbc295af0753313d8; lease codex-20261003-customer-feedback. Seven supplied mobile screenshots inspected in order. Prior final FTP37109006579 and doc FTP37109292345 both SUCCESS; previous pending publication is complete. First screenshot is a real CUSTOMER profile using a mailbox outside the three approved administrator identities; do not infer admin capabilities from its heading Panel, and never elevate an unrelated email merely from a screenshot.

Ranked priorities: canonical manual orders/timeline10, compact storefront/category prominence9, labels/gold8, editing/media guidance7, full automatic financial integration4. Product request labels now Persian Purchase=خرید, available-path=درخواست تغییر, unavailable-path=درخواست تولید; existing durable six path IDs remain unchanged. Production brand/packaging labels explicitly اختصاصی. Golden title stroke removed and replaced with subtle neutral shadow; typography remains matched. Mobile hero capped26svh (160–224px) and caption shortened; about/capability image heights and all intervening gaps reduced; capability icon shares title row. Full-width product banners strengthened (12rem, border, title) rather than overflowing viewport. Safe button scrolls to category banners without changing Vue hash route. Footer spacing/padding reduced with6.9rem logo preserved at visual right; no section/content removed. Deferred device/browser/contrast acceptance is still OPEN.

Canonical tracked_orders and append-only tracked_order_events are new create-only tables. Guarded additive deployment must snapshot private SQLite before migration; do not use code-only lane for this change. Admin order cards also show canonical customer name and ID; customer responses omit that admin metadata. Customer selection includes ID/email to disambiguate similar names. Active admin lists/registers requests for existing active CRM customers, sees/changes adjacent stages, adds reason notes (internal default or explicit customer visibility), manually confirms invoice and deposit once. Deposit requires invoice; production/preparation and subsequent stages require both confirmations. Terminal delivered/cancelled records allow notes only; all changes require content revision and emit per-order events plus activity audit in transaction. Other admins cannot view/create/change primary-owner-linked orders. Customer endpoints always use authenticated session customer, reject submitted customer_id, expose only own orders and public notes, exclude admin revisions/identity/internal events. No hard deletion or stock reservation/payment automation.

Custom Admin gains Orders & tracking tab; real customer panel gains own timeline/empty state above profile. Admin can register offline/WhatsApp orders manually. Both product WhatsApp selector and final production wizard offer explicit Register request for tracking for actual backend customers (WhatsApp remains independently available to guests). Successful registration returns reference and panel link and disables resubmission for the unchanged form. Changing request opens a new explicit request. No claim of exactly-once across network timeouts/browser reload: server idempotency is NEXT P1.

Manual confirmations are operational records, NOT automatic bank settlement or generated fiscal invoices. Remaining order work: structured quantities/product lines/pricing/currency, invoice files/receipts with private authorized uploads, customer invoice acceptance if required, payment amount/reconciliation, idempotent request tokens, admin/customer corrections and notification delivery. Customer notes/forms are plain text only, no HTML. Actual payment evidence/date/amount and backward-stage correction need review before accounting use. Do not expose demo order fixtures on root.

Images: real PRODUCT upload already exists under custom Products→edit→gallery (6 JPG/PNG/WebP,8MiB,5000px limits). Homepage text edits exist under manufacturer/content and live visual editor with save/publication; generic dictionary via languages. Shared uploaded HOME hero/about/capability/banner images do NOT yet have a custom canonical management interface; next media batch must add safely owned uploads/validated target mapping/revision/publication, NOT browser data URLs or instructions to email images. Existing customer profile uploads remain unimplemented. Explain these distinctions in handoff; do not claim all photos can be replaced already.

Validation local full app type-check/build60tests PASS;30 source checks PASS; WhatsApp tests updated to requested new text. Five focused backend tests added for full lifecycle, confirmation gates, stale rollback, customer ownership/private-note exclusion and owner protection; Initial backend CI37117547262 / additive37117547259 correctly stopped on first-edit409 failures caused by transient create/save model defaults/timestamps. Fixed snapshots to refresh persisted rows before revision/output. The harmless release comment retriggered the guarded additive lane without modifying any deployed migration. Backend Additive Deploy37117683517 SUCCESS: private database snapshot followed by create-only order/event tables and health verification. Final implementation abfd780e4d5a83a866ad85c5117bff1dbbdc4c34: Backend CI37118280997 SUCCESS (104 tests), Backend Code Deploy37118280989 SUCCESS, FTP37118280992 SUCCESS including QA, Test29 and guarded root promotion. Local Vue60 tests/type-check/build and30 source checks PASS. Root and /t/29/ HTTP200 both reference index-Cc9nTUyh.js / index-Cragsg8W.css; backend/up200, guest admin/customer order endpoints401. No actual production customer/order/payment rows modified for testing. Authenticated owner/customer end-to-end, upload and mobile visual acceptance remain OPEN; do not claim those were performed. Frozen Tests01–28 unchanged. Public/customer_name privacy assertion added; manager customer selection includes ID/name/email.


## Bounded bulk status and bright gold typography — 2026-10-03

Closeout within owner20-minute cap: Backend CI37108898574 and Backend Code Deploy37108898659 PASS;99 tests/830 assertions and strict Composer/audit/hygiene PASS. Initial UI740a7dfd2daf64408281d0dddeb843f521f7de4d published by FTP37108813424 at root and Test29: fresh HTTP200, index-CPDSNzmh.js/index-BPuGIeWU.css. Core gold and bulk-status controls are live. Final source5defdacbce28e5beae422c4cde3f1fb814463e57 also restores translation fallback/editor reactive refs/full app type check and theme-token outline; local app type-check/build/60tests PASS. Final FTP37109006579 still IN PROGRESS at closeout; final index-pb7y_mLD.js/index-ZFrz1V-D.css not yet confirmed live. Guest noCSRF bulk POST419 and health200. Actual owner/browser/visual acceptance OPEN. No production rows/passwords/email sends used as test data. Monitor final FTP before another UI publication; do not repeat completed core. Deletion/password/mail/tag and remaining domain connections remain open.


Owner requests maximum ~20 minutes; baseline 44ed36ffa4a5da89cf3ec0106b99c11080b79baf; lease codex-20261003-bulk-status. Ranked options: focused canonical bulk status (10 selected), one heavy domain (7), all-at-once (5), stock interface (3), browser-only actions (1).

Custom Users/Customers/Products tables gain visible-page selection, select-all, selected count, clear and confirmation modal for activation/deactivation. Server accepts at most100 distinct ID/revision pairs; outer database transaction reuses existing single-row authorization, revision validation, account/customer synchronization and per-record audit; any missing/stale/forbidden item rolls back all changes and audit. Protected owner and actor are excluded from account bulk operations. Products preserve taxonomy/specs/media/names/availability. No schema/dependency change.

Producible text now matches subcategory title .78rem/900 (English600), centered, bright brand gold with fine dark outline in light mode and unoutlined gold in dark; no navy badge. Supersedes smaller400 typography and brown #805300 per latest explicit owner instruction. Full visual/device acceptance OPEN; do not claim bright fill alone meets contrast without its outline.

Full application type-check/build/60 tests and30 source checks PASS. Correct pre-existing translation fallback recursion and pass reactive enabled references to visual-editor selection/resizing; annotate target registry and safe regex indexes. Package type-check now explicitly checks tsconfig.app rather than empty root references. Initial backend focused suite failed only because new tests named activity_logs instead of the existing activity_log model table; assertions corrected to canonical ActivityLog::count(). Backend focused tests added for rollback/conflict, owner/actor permissions, linked customer status, product visibility and bounded/duplicate/auth failures; remote CI/deploy results pending at implementation commit. Actual authenticated owner/browser acceptance remains OPEN.

NEXT: safe bulk deletion with explicit count warning and dependency/history policy; secure existing-account password reset with session revocation (never same shared password), real configured email composition/delivery and per-recipient audit, persistent editable tags displayed in rows. NOT delivered in this batch. Canonical specification editing, shared titled WhatsApp settings, orders/timeline/payments and device settings remain open; do not imply all prototype domains connected.



## Light corrections; next urgent integration batch — 2026-10-03

Baseline c988c69fbad27582fa9412d8395ce1bc4abc64d1; lease codex-20261003-light-corrections. Owner explicitly chooses a bounded light batch, then a separate heavier batch to preserve token budget. Ranked: preserve custom UI and canonical permissions (10, selected), all-at-once (7), stock fallback (5), rebuild (3), browser-only settings (1).

Footer columns occupy full width; enlarged logo occupies its own compact bottom row aligned visually right in every locale. Remove internal integration-progress and social-placeholder copy. Top admin entry is «پنل مدیریت»; signed-in navigation reads «پنل». /tracking recognizes actual admin identity and renders live custom AdminDashboard instead of another sign-in gate; customers retain their own dashboard.

Product table and messages emphasize six subcategories; existing individual names remain stored and editable inside collapsed optional controls. New products can initialize the internal Persian name from canonical subcategory/code. Status choices are available/producible. Old unavailable and made_to_order records remain intact, both match the producible filter; untouched old availability stays unchanged when saving. Producible gold text is #805300 in light mode (4.90:1 on mint, 6.66:1 on white) and unchanged brand gold in dark mode (9.22:1 on dark surface). No navy badge backing reintroduced.

Only verified primary owner can edit its own name with revision checking. No other account may edit it. Disable/demotion/deletion are additionally rejected at model level; self-deletion is forbidden too. Existing reserved email/role hierarchy remains protected. No password reset/role conversion added in this batch.

WhatsApp destination defaults to 09933509793 / 989933509793. Prior 09381009231 / 989381009231 remains retained. Shared editable/addable titled Business/Personal contacts, selected default and per-admin contact numbers are NOT implemented yet. NEXT urgent batch: canonical specification editing with typed schema/required/negotiable fields and conflict checks; then shared WhatsApp settings with initial Business/Personal titles, normalized numbers, protected admin/primary-owner authorization, audit and revision checks. Never fake shared settings with browser storage or replace existing specifications with guessed fixtures.

Core integration estimate: 4–6 focused remaining runs: specifications/taxonomy/media gaps; shared contacts/settings; secure existing-account reset/CRM association; real orders/timeline/payments (1–2 runs); shared device preferences and end-to-end acceptance. Advanced accounting/analytics may require additional runs. Report actual capabilities, not a blanket backend-complete claim.

Validation PASS: local/FTP type-check/build and 60 frontend tests / 15 files; 30 source/frozen/media/release checks. Backend CI 37104373470: 94 tests / 791 assertions, strict Composer validation, locked dependency audit and secret hygiene PASS. Backend Code Deploy 37104373420: guarded code-only activation, health/auth/resource smoke and cleanup PASS. Final FTP 37104477652: QA, scoped Test29 publication/checksums and guarded root promotion PASS. Backend source ec36645f849fa2f64780379a0033308aa0ef3048; final UI/runtime c9e44fbb8ca3d0b49955030a82e6346dfd6a92a5. Fresh root and Test29 both HTTP200 and load index-DDbx9iHz.js / index-BaryU0P4.css; fetched JS contains 989933509793 and CSS contains contrast gold plus separate footer row. Live health200 and guest account/customer directories401. The tracking route embeds live AdminDashboard directly, avoiding a session-hydration remount loop, and pauses the inactive visual editor. Owner-linked CRM row is hidden from other admins and rejects their edits. Actual-owner/device browser acceptance OPEN. No schema/dependency or private production data changes. Tests01–28 frozen; root remains29.


## Custom administration default and responsive header — 2026-10-03

Baseline e4bc63346d9afb4ad8a7a7a795a93303d0212f7d; lease codex-20261003-custom-only-header. Owner requires the preserved Vue interface as the ordinary management surface. Historical direct Filament fallback links and incomplete real-domain integrations explain stock-panel entry; this release removes those ordinary links and protects the entire stock panel, including persistent Livewire requests. Only active verified primary owner can explicitly choose integration-gap, diagnosis or recovery, yielding an audited session-scoped 15-minute permit. Logout, expiry and revocation clear access. Ordinary admins keep business API access.

Custom content, shared four-language translations and the existing visual editor now use canonical Laravel Style Profile drafts, checksum conflicts, version history, restore and root/test publication. Existing semantic target IDs remain authoritative; additional dictionary keys use collision-free UTF-8 encoded IDs. Root uses published production copy rather than stale browser-local overrides. Real admin authentication enables the editor. Device-specific appearance preferences and prototype analytics remain unintegrated; do not present those as shared production administration.

Desktop language selector shows only the language name. Mobile always exposes help, globe plus abbreviated language opening a centered themed modal, brightness toggle and actual-session sign-in/logout icon. Unsaved theme defaults light and preserves explicit saved choices. Why-number border is 1.85px gold, text secondary, font 1000 .72rem / 1 Inter, Roboto, sans-serif. Capabilities heading/intro defaults hidden through reversible appearance schema6 flag; schema5 preferences migrate without loss and visual-editor visibility override remains available.

Migration inventory: real product core editing, upload/order/archive, customer CRM core, account create/status and owner hierarchy, style/text/history/publication and content/languages are connected. Product specifications/taxonomy management, physical gallery removal, existing-account password reset with session revocation, role conversion and CRM-account association still require custom integration. Prototype orders/timelines/payments/analytics and shared per-device preferences are NOT completed. Never enable browser-only demo mutations to satisfy a management link. Preserve existing custom forms/tables/editor while integrating those domains.

Validation PASS: local and FTP type-check/build, 60 frontend tests / 15 files, 30 source/frozen/media/release contracts. Backend CI 37101039781: 93 tests / 783 assertions plus strict Composer validation, locked dependency audit and secret hygiene PASS. Backend Code Deploy 37101039794: guarded code-only activation and health/resource smoke PASS. Final FTP 37101470563: QA, scoped Test29 publication/checksums, production custom-admin authentication boundary and guarded root promotion PASS. Runtime 0214da02c90abd29c62a61b17a479ed83dd7dfd4; final JS index-DGmG5vAo.js and CSS index-yH_Z3kwn.css match fresh root and Test29 HTTP200. Live /backend/up=200; guest stock login/products return302 to https://armaghantrading.com/#/admin; guest real products API=401. Initial payload and middleware-order failures were rejected and corrected before successful backend activation; obsolete root-readiness stock-login expectations were corrected. Inactive editor synchronization is paused to avoid duplicate writers when using custom content/language panels. No schema/dependency changes or private production records changed. Tests01–28 frozen; selected root remains29. Visual/device and real-account acceptance remain OPEN.


## Real account management and owner hierarchy — 2026-10-03

Owner asks why prototype management links remain unavailable, authorizes amirmashti1378@gmail.com as a business administrator and motealle@gmail.com as the superior primary owner. Baseline 4443bd35246aaa0b283b30730cd306d0fe2c75f0; lease codex-20261003-admin-authority. Ranked options: preserve custom domain integration (10, selected), all domains at once (7), existing stock fallback (6), rebuild custom administration (4), browser-local authority (1).

- Verified Google allowlist now contains motealle@gmail.com, armaghantrading.company@gmail.com and amirmashti1378@gmail.com. The new identity becomes an administrator on its next successful stateful, verified Google callback; code deployment alone does not claim an existing database row has been elevated. Inactive accounts remain rejected. Primary-owner authority requires active admin role, verified email and exact configured primary email; no browser/request role can grant it.
- Preserve custom AdminDashboard and table/AdaptivePanel surfaces; Users joins real Customers and Products. Server-paginated/searchable accounts, customer account creation with confirmed hashed initial password and linked canonical Customer, name/status edits and archive without hard deletion. Owner alone may create additional administrators and view/manage administrator account status. Other admins can manage customer accounts, never an admin or owner. Reserved Google identities cannot be claimed by admin-created or public signup passwords. Owner account cannot be edited/deactivated via these APIs, including by itself; ordinary own password changes remain on the existing protected account-security page.
- Administrator emails are immutable at the User model level, including the existing Filament profile: a lower admin cannot claim the owner's mailbox even before the owner account exists. Owner may reactivate a reserved inactive customer account; only its next verified Google callback can elevate it. Focused regressions cover both paths.
- Existing emails and roles are immutable in this slice. Resetting another existing account password, role conversion, destructive deletion, impersonation and CRM-account linking are NOT delivered. Password recovery/reset must include existing-session revocation before implementing. Creating a CRM customer is still distinct from creating a login account.
- Add shared real-admin identity/navigation/logout on public pages so a genuine admin is not shown only a customer/demo role. Administrator session reports primary-owner state. Customer session additionally rejects a disabled/noncustomer linked User even if its CRM record is reactivated. Product/customer links require that same real web session. Guest/disabled/customer authority cannot mutate management data.
- Disabled custom content/appearance/language/overview tabs reflect incomplete real-data integration, not proof of an account permissions failure. Existing business resources remain available in Filament. Do not enable prototype-local stores as production management. Next: secure existing-account recovery/role management with authentication proof and session revocation, canonical product specifications, then preserved visual editor/style profile and device/content/language settings with real admin authorization and shared persistence.
- Verification PASS: local type-check/build and 58 frontend tests / 15 files; 30 workflow source/frozen/media/release checks plus two custom-admin source contracts. Backend CI 37097360140: 89 tests / 741 assertions, strict Composer validation, locked dependency audit and secret hygiene PASS. Backend Code Deploy 37097360143: guarded code-only activation, health/admin/catalog/resource smoke and temporary cleanup PASS. FTP 37097360139: QA, smoke, Test29 publication/checksums and guarded root promotion PASS. Runtime f989865bac8eaa5cc6f3a9851c516d6deb3ca65f; final JS index-LY52vbHs.js / CSS index-CPT5jm1O.css. Fresh live health GET=200, guest account directory GET=401, no-CSRF account-create POST=419. Actual owner/new-admin sign-in and authenticated live account operations remain OPEN; no production accounts/passwords/private data changed by the agent. Tests01–28 frozen; root remains selected29 with guarded revision refresh.


## Preserved custom administration — products and media, 2026-10-02

Owner authorizes the next bounded custom-admin domain. Baseline/rollback checkpoint: `b2d0b7cdf12d0359789b98d95cce995a1901f475`; lease `codex-20261002-custom-products-media`. Five ranked options: preserve existing UI with canonical Laravel/Spatie (10, selected), all domains at once (7), restyle stock admin (6), independent product/media services (3), browser-only persistence (1).

- Preserve AdminProductsPanel/ProductEditorPanel entry components, AdaptivePanel, existing table/form/surface styling; add live server mode. Products tab joins Customers in the custom real-admin route; other tabs remain unavailable pending integration. Existing Filament remains an operational fallback.
- Same Product, taxonomy and Spatie product-gallery models; authenticated active-admin, CSRF-protected, bounded paginated/search/filter API. Create/update names in four languages, code, subcategory, availability, active/archive and order. No hard deletion. Existing specification values are preserved; moving a product with existing values across taxonomy is rejected. Structured specification editing remains next work, never fake prefix defaults.
- Real multipart image upload; JPEG/PNG/WebP, 8 MiB, 5000x5000, six items; MIME/decode verification, server-generated safe filename, existing EXIF/orientation sanitization and non-upscaled card/thumb conversions. Preview and exact-owner scoped gallery ordering; files stored only in existing host-centric canonical paths. No new tables/dependencies/migrations. Physical image removal remains existing Filament fallback; no custom destructive action introduced.
- Content revision covers fields, specification values and ordered gallery, checked under transaction before changes. Failed processing cleans only this request's new media/files before rollback. Audit actor/subject/field names only. Same public adapter refreshes after successful editor close and hides backend-archived local copies.
- Local build/type-check and 56 frontend tests / 15 files PASS; 31 source/frozen/media/release contracts PASS. Backend CI #68 (37061931861) PASS: 79 tests / 662 assertions, strict Composer validation, locked audit and secret hygiene. Backend Code Deploy #24 (37061931645) PASS: production health/admin/catalog/resource smoke HTTP 200 and temporary cleanup PASS. FTP #353 (37061066948) PASS: QA, smoke, Test29 publish/checksums and guarded root promotion. Later backend-only FTP #358 (37061931696) passes QA/smoke and correctly skips UI/root. Final source runtime `d729344e42218fe45af33d818e021a19a35d7e84`; initial frontend publication `02bbb142cccb81de14f759c66d5b8d730a23ea60`; JS index-DpQkpQj3.js / CSS index-CPT5jm1O.css. Root browser reload loads this JS, guest custom-admin page shows sign-in gate and zero management tables. Fresh live health GET=200, admin products/taxonomy GET=401; no-CSRF create/image-upload/image-order POST/PUT=419. Actual owner authenticated product/media browser acceptance and deferred device/visual checks remain OPEN. No production product/customer records or credentials changed by the agent.
- Acceptance caught and corrected partial Spatie model serialization and the canonical `order_column` mapping before backend deployment. Real JPEG with comment metadata verifies stripping, safe generated name and non-upscaling; executable uploaded extensions remain rejected. Upload failures preserve prior files. General admin and image-upload throttles have distinct keys: 10 upload attempts/minute; list reads do not consume upload budget, verified by a focused test. Initial backend test gates refused deployment until final PASS; no migration/dependency or private-data changes.


Next: structured canonical specifications, then existing style-profile/editor/device-settings authorization and persistence. Do not claim all custom management modules migrated.



## Preserved custom administration — customer vertical slice, 2026-10-02

Owner explicitly requests the previously designed administration interface connected to Laravel rather than replacement with stock panel styling. Baseline checkpoint: `4b19f5da25734a47facd68396ed6538bf79fc207`. Shared lease: `codex-20261002-custom-admin`.

| Rank | Path | Score | Reason |
|---:|---|---:|---|
| 1 | Reuse custom UI, connect one complete domain flow at a time | 10 | Preserves design and permits focused persistence/security acceptance |
| 2 | Connect all administration at once | 7 | Larger failure scope |
| 3 | Restyle the stock panel | 6 | Rebuilds approved interaction details |
| 4 | Independent admin data stores | 3 | Divergent data |
| 5 | Browser-local administration | 1 | No shared persistence or real authorization |

Selected option 1. This run connects `/\#/admin` and `/t/29/\#/admin` to real admin session and Customer records using the existing AdminDashboard tab shell, table, form, profile-head and AdaptivePanel styles. Customers are the first migrated domain; other custom tabs remain visible but disabled until wired. Existing Filament product/media/customer operations remain available through explicit links. No stock replacement, new database, dependency or migration.

- Active administrator is checked by existing Laravel `active.admin` middleware on every API request. No review role/storage state grants access. Session and customer responses are no-store/private; inactive/customer/guest principals cannot read or mutate. Administrator logout rotates session state while retaining independent customer authentication.
- Paginated/searchable customer list; create CRM record; edit company/contact/country/internal notes/priority/access flags; deactivate/reactivate without deleting records. Same Customer Eloquent model and database as Filament, with explicit fields. Public account registration remains owner-operated; admin form never changes account email/password/user ownership.
- Revision fingerprint prevents stale edits even within one timestamp second, inside a database transaction. Conflicts require reload; no silent overwrite. Audit stores actor/id/field names only, not note/contact contents. Failures remain visible and no fake row/demo-order data is used in the live custom screen.
- Customer password/timeline/payment/photo/impersonation and bulk deletion prototypes are not exposed as live operations. Customer counts come from the server page, not fixtures. Disabled customer access retains records.
- Password administrator login opens the custom route; verified Google owner setup page links there after private password setup. Ordinary Filament login remains available. Test29/root selector preserved; 01–28 frozen.
- Backend CI #62 (37051870668) PASS: 70 tests / 538 assertions; Backend Code Deploy #18 (37051870771) PASS, health/admin/catalog/resource smoke and temporary cleanup PASS. Frontend 53 tests / 14 files, type-check/build and frozen guards PASS. Initial FTP #348 (37051870707) Test29/root PASS. Final UI label release FTP #351 (37052472009): QA, smoke, Test29 publish/checksums and root promotion all PASS. Final JS index-LZ6WcOKf.js / CSS index-B0UfuJw4.css, lazy AdminView-C-JWJxiT.js; root browser reload confirms final JS and custom admin route. Live guest admin session/list GET=401 and no-CSRF customer-create/admin-logout POST=419. No production customer records or credentials inspected, created, edited or deleted by the agent. Actual owner authenticated browser writes/reload, mobile/tablet visual acceptance and valid owner Google provisioning remain OPEN.

Next bounded slices: (1) preserve AdminProductsPanel/ProductEditorPanel and connect canonical Product CRUD and existing Spatie media validation/ordering; (2) real admin access to existing style profile/editor publishing and device settings; (3) remaining dashboard/lead data only when actual services exist. Do not duplicate services or claim a fully migrated custom admin.

Implementation references: official Laravel 13 request-forgery protection and database transaction documentation. Existing session/CSRF mechanism remains unchanged.

## Owner administrator access and real password accounts — 2026-10-02

- Owner explicitly authorized administrator access for motealle@gmail.com and armaghantrading.company@gmail.com, real email/password sign-in, public customer signup, removal of the direct-link login tab, transparent gold producible labels, and a footer logo 130% larger at bottom right.
- Five ranked methods: verified Google owner provisioning + real password flows (10), separate admin password panel (8), Google-only (7), public magic-link flow (5), browser demo authentication (1). Selected the first; no browser-local role or typed email alone grants administrator rights.
- The server owner-email allowlist is configuration-backed. Only stateful Socialite with a valid subject and verified Google email can create/elevate those administrators. Disabled accounts remain disabled; promoting an existing customer disables its customer access and replaces its old password. Existing administrator passwords survive repeat Google login.
- Owner Google login establishes real Filament web authentication and opens /backend/account/security with a 10-minute, own-user, one-use password setup proof. The user chooses the password privately in the browser; no password is seeded, displayed, transmitted in chat or saved in Git. Existing password changes require current password or fresh Google proof. Profile management is enabled in Filament.
- Same-origin CSRF-protected POST login/register routes hash passwords, enforce at least 12 characters with letters/numbers and confirmation, rate-limit login per account and IP, and issue real customer sessions. Public signup always creates customer role, cannot claim owner emails, cannot set verified/admin/internal fields, and rejects duplicate emails. No email verification or password-reset mail delivery is claimed.
- LoginSheet uses only real server login/signup on root and Test29. Direct-link tab removed; existing safe manager-issued Magic Link consume remains functional for compatibility. Clear administrator password-panel shortcut remains visible. Real customer account includes a password-settings link.
- Producible badge keeps its gold text, centered small weight 400 typography, with transparent background and no navy border/shadow. Footer brand moved after columns in DOM and aligned physical bottom right; 3rem to 6.9rem is +130% (2.3×), with contained image and no adjacent text. Editor target IDs remain stable.
- Tests 01–28 frozen; Test29 remains active and selected at root. Local type-check/build + 51 frontend tests PASS; Backend CI #61 (37046579401): 63 tests / 473 assertions PASS. Code deploy #17 (37046579406): deployed and health/admin/catalog smoke PASS. Initial FTP #345 (37046579358) stopped before UI deployment on an obsolete active-source assertion requiring browser-local signup and a public Magic Link tab; owner-requested semantics were corrected in Test19/Test24 source contracts, without changing frozen numbered folders. FTP #346 (37046866862) QA/type-check/51 frontend tests PASS; Test29 and root publication/checksums PASS; live root reload loads index-DhRFzVDI.js and confirms both real login/signup forms, no public direct-link tab, and the real admin login destination. Actual owner Google sign-in/password setup and live authenticated logout remain OPEN until exercised; no production credentials or customer records inspected.

## Real customer profile isolation, logout and Why cards — 2026-10-02

- Owner reported a retry after browser Back, generic Google failure, a Baghdad Buyer profile and no visible logout. Root customer UI requires real backend authentication, but the customer snapshot adapter incorrectly merged a real numeric ID into a same-ID demo fixture. Null company/country fields inherited the demo name, address, flag and fake order metadata. This is a client fixture collision, not evidence of another real customer's records being disclosed.
- Replace all fields of a colliding record with server-authoritative identity or empty/default state; never borrow fixture details. Authenticated self-session/Magic Link responses now expose only own user name/email as read-only additions; profile PATCH still cannot alter user name/email or internal fields.
- Real customer dashboard omits browser-only photo/address editing and fabricated order timeline/payment actions; those are not implemented production order workflows. Name/company and WhatsApp retain existing guarded backend editing; email is read-only.
- Explicit logout is visible in Tracking header, uses the real server logout, disables while pending and reports failure without claiming logout.
- Invalid Socialite state now returns only a safe `auth_reason=expired` marker. Localized guidance starts a fresh login from the site rather than replaying browser Back. Authentication state validation is preserved; no stateless bypass.
- User explicitly requested visual repair of Why Armaghan. Test29 uses spaced mint cards, green 3px side accents, rounded corners and smaller numbered markers. Historical selectors/older numbered snapshots remain untouched; approved semantic colors and editor targets remain available.
- Root selector remains 29; revision bumped solely to repromote the updated active Test29. Test29 and root deployed and verified. Tests 01–28 remain frozen.
- Local type-check/build and 51 frontend tests across 13 files PASS. Backend CI #60 (37032219502), code deploy #16 (37032219436), and FTP #343 (37032219602), including Test29 and root promotion, PASS. Backend: 52 tests / 376 assertions. Fresh live status enabled:true, guest session 401, and invalid-state callback 302 to root with auth_reason=expired. Actual customer logout/repeat Google login acceptance remains OPEN.

| Rank | Profile method | Score | Reason |
|---:|---|---:|---|
| 1 | Authoritative full snapshot + own readonly identity | 9.5 | Removes actual ID-collision cause without account bypass |
| 2 | Clear browser data manually | 5 | Temporary, owner-dependent |
| 3 | Renumber demo customers | 4 | Future collisions remain possible |
| 4 | Hide every profile name | 3 | Conceals legitimate identity |
| 5 | Bypass OAuth state | 0 | Rejected security weakening |

Selected: option 1. Visual choice: semantic mint cards with green side dividers over one continuous blue-bordered block; preserve current four texts and editor registry.

Deployment closeout: implementation commit `8136892dc9c689c11f5d84a622236811a4f2b0d2`. Published active assets `index-BN1V-7yO.js` / `index-DMxFJMmU.css` passed HTTP verification; root version 29 HTML and selected assets verified, launcher still links Test29 first. Browser checked Persian Why cards on /t/29 (four rounded cards, 13.6px gap, no list border, 1px card border and 3px side accent); desktop overflow absent. Root browser reload confirmed the same new JS and localized expired-login guidance with a fresh sign-in button. Guest Tracking shows no demo customer profile. This is limited desktop visual acceptance, not full mobile/multilingual QA or real-account authenticated logout acceptance. Product/customer admin resources and product-image upload are implemented; production admin upload acceptance and complete customer order/payment workflows remain open.



## Google activation and frontend return repair — 2026-10-02

- Owner created the Google web client and installed private credentials in both `armaghan-data/.env` and `armaghan-backend/.env`; neither file nor secret is in Git. Live status now returns enabled:true.
- Read-only redirect check: HTTP 302 to accounts.google.com; expected client ID/callback, openid/profile/email and state present.
- Owner reported the Laravel welcome page after Google login. A fresh cancellation probe reproduced HTTP 302 to https://armaghantrading.com/backend/#/tracking?auth_error=google. Laravel prefixes frontend-relative redirects with the production /backend root.
- Repair uses the fixed production origin plus the existing strict root/numbered-test path allowlist for success, cancellation and invalid-state returns. No authentication bypass or email-only linking.
- Two regression cases force a /backend URL root and cover successful root login and cancellation to root/numbered paths, including hostile path fallback. Existing assertions now require the fixed production origin.
- Deployment/tests and live root cancellation probe PASS; see closeout evidence. Real Google signup/repeat login still OPEN; the screenshot is not proof of an authenticated customer session.
- Tests 01–28, Test29 assets, root selector, host credentials and database schema remain unchanged.

| Rank | Method | Score | Reason |
|---:|---|---:|---|
| 1 | Fixed frontend origin + existing strict path allowlist | 9.5 | Repairs actual subdirectory behavior without extra configuration |
| 2 | Configurable frontend origin | 8 | Flexible but adds a host setting |
| 3 | Change all backend base URL settings | 5 | Affects unrelated backend links |
| 4 | Redirect backend welcome route | 4 | Masks the wrong callback destination |
| 5 | Browser-side forwarding | 2 | Depends on loading another page |

Selected: option 1.


Last reconciled: 2026-10-02
Canonical source checkpoint for Test29 promotion: `1fafd9638777e26796acedc60b27dfd545736794`

This file is the **current operational source of truth** for the next run. Historical decision records remain useful, but when an older document conflicts with this file, use this file plus the latest `docs/HANDOFF.md` and `docs/BACKLOG.md`.


## Root Test29 and Google preparation — verified 2026-10-02

- Selected root version: 29, independently from active numbered development. Public root: https://armaghantrading.com/#/ ; /t/29 remains live; Tests 01–28 remain frozen.
- Frontend release 5d7af888959604518cca693e8747c8dbc36fb2f1, FTP run 37009040766: QA, 49 Vue tests across 13 files, type-check/build, scoped /t upload, published artifact checksum/launcher verification and root promotion PASS.
- Root/auth verification commit 1a4de2db706f6b14bcf2e5e63fc79c9ecaa34c86, FTP run 37009477221: static QA, eight promotion/rollback tests, guest customer HTTP 401, Products/Customers login boundary and root HTML/asset verification PASS; /t deployment SKIPPED.
- Google backend 0a07d9b98bfc8e5a4d297c02b4626064167255fb: Backend CI 37008505779 and Additive Deploy 37008505784 PASS. 49 backend tests / 348 assertions; one create-only identity table; consistent production database snapshot before migration; activation and admin-login smoke PASS.
- Live readiness reports Google provider configured=False. Credentials/Cloud registration and an actual Google signup/repeat login are OPEN. Never claim real Google login acceptance from mocked tests.
- Fresh desktop DOM at root: all four home eyebrows display:none; product badges read Producible in the observed English locale, 11.2px, weight 400, centered with zero center offset. Four locale source defaults preserve the concise equivalent (Persian تولیدپذیر). Root product links resolve /#/products; Home logo/hero/about images loaded. No mobile/tablet or broad theme/language visual acceptance is inferred.
- Real product upload/customer CRUD already exist in Filament. Guest /backend/admin/products redirects to /backend/admin/login. No authenticated upload/customer edit was performed in this run because no real admin session was available.
- Root accepts real Backend customer authentication only; browser-only review/admin roles do not authenticate root. Root LoginSheet hides local demo password/signup forms and offers backend Google/Magic Link and real admin entry.
- Root Style Profile reads production; /t reads staging. The root asset base does not change native/router/skip-link navigation destinations.
- Earlier pipeline attempts stopped safely before the new upload because of workflow-string escaping or historical text-only assertions. Corrected YAML was locally parsed; current release and all publication gates PASS. Use callback replacements for JavaScript replacement text containing shell dollar/apostrophe sequences.
- Follow-up P0: owner Cloud setup/private server credentials; real authenticated product-image/customer/Google acceptance; verify canonical root fragment paths for customer Magic Link/FavoriteShare against private server configuration (source historical defaults remain /t/27); complete deferred mobile/tablet and broad visual acceptance.

## Test29 — prior nonvisual release, 2026-10-02

Owner instruction: defer visual testing; preserve all previous versions; create a new numbered folder and prepend its link.
- Tests 01–28 are frozen. Test28 source checkpoint: `snapshot/test28-final` at `1fafd9638777e26796acedc60b27dfd545736794`.
- Test29 is the active release lane. Build/deploy target: `/t/29`; link `./29/index.html` is first in the launcher.
- Numbered build and FTP boundaries refuse targets <=28. Root was prohibited in the prior nonvisual run; the newer owner-authorized root promoter supersedes that restriction only for root index.html. Remote deletion remains prohibited.
- Test29 browser state uses `armaghan:test29:*`, including the formerly shared manual-language setting. No migration writes previous-version keys; production Backend sessions/catalog remain intentionally shared.
- Localized Why Armaghan eyebrow defaults for Persian, Arabic and Sorani; English retained. Existing locale/text overrides retain priority.
- Three new automated locale tests cover old-key preservation, new-version reload and four-language defaults. The dark-heading numeric guard is carried forward.
- Visual/device/admin-session acceptance remains OPEN and deferred by owner instruction. Automated PASS must not be presented as visual acceptance.
- Test29 release commit: `29dac32927dffd128a388a69fec5f9888ce352a9`. FTP Deploy #328, run `37003816665`: plan, QA, type-check, 44 Vue tests (12 files), build, FTP smoke, deploy-t and nonvisual HTTP verification PASS; deploy-root SKIPPED.
- Published index.html and initial JS/CSS SHA-256 match the built artifact; published launcher lists `./29/index.html` first. Tests 01–28 build/deploy boundaries PASS. All 19 prior numbered source blobs present in Git retain their starting SHA.
- First attempt #327 (`37003682710`) deployed successfully but its verification incorrectly included external font stylesheets. The verifier now checks build-owned local assets; corrected #328 passes. Theme bootstrap also uses the Test29 namespace.
- URLs: https://armaghantrading.com/t/29/ and https://armaghantrading.com/t/index.htm . Visual/device/authenticated-browser acceptance is still OPEN; no visual tests performed in this run.

| Rank | Method | Score | Reason |
|---:|---|---:|---|
| 1 | Isolated Test29 + localized defaults + automated freeze/storage contracts | 9.5 | Concrete release without visual-layout changes; protects old snapshots |
| 2 | Copy current release into a new lane only | 8.0 | Safe but fewer functional corrections |
| 3 | Documentation-only closeout | 6.0 | Does not deliver a new version |
| 4 | Add more admin capabilities | 4.0 | Core capabilities already exist |
| 5 | Layout redesign | 2.0 | Requires deferred visual testing |

Selected: option 1. Storage rationale: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API .

## Executive status

The original minimal backend is operational. Preserved custom administration is partially integrated: the customer slice is delivered, products/media/settings integration and actual-owner authenticated browser acceptance remain open. Core admin/catalog/media/customer-auth/share flows, guarded deployment, encrypted off-host SQLite backup and artifact round-trip restore verification are live. Test 29 is the active mutable review lane; FTP #328 deployment and nonvisual HTTP verification passed. Final end-to-end QA and handoff remain open; visual checks are deferred by owner instruction.

Current UI lane:
- Tests 01–28: frozen/immutable; preserve their live folders.
- Test29: active; build/deploy only /t/29 and the mutable launcher.
- Source checkpoint: snapshot/test28-final. Browser keys: armaghan:test29:*.
- Test29 inherits the delivered Test28 behavior with storage isolation and localized Why Armaghan defaults.
- Prior FTP #320 and #325 evidence belongs to Test28, not Test29. Test29 FTP #328 and nonvisual HTTP verification passed.

Current backend lane:
- Laravel 13.34.0 is live under `/backend`.
- Production SQLite is active and is the primary database.
- Production Style Profile persistence/version/restore semantics are verified against the live SQLite database.
- One real active production administrator exists.
- Filament login page is live.
- Category/Subcategory/Product/Customer Filament Resources are implemented and live in production. Taxonomy commit `4281034656...` passed Backend CI #31; Product/Customer commit `de450a15...` passed Backend CI #33; Backend Code Deploy #3 passed with all four Resource routes returning HTTP 200.
- A guarded code-only Backend update lane is operational: it refuses Composer/migration drift, creates a pre-swap SQLite snapshot, stages private/public code, HTTP-smokes the release and rolls code back on failure. Run #1 deliberately rolled back after a public-permission smoke failure; Runs #2–#5 passed.
- Public catalog API is live at `/backend/api/catalog/categories` and `/backend/api/catalog/products`; production catalog is initialized with **3 categories / 6 subcategories / 18 products**.
- Test 27 performs non-blocking Hybrid Sync: Backend-managed names/status/active state overlay the browser catalog. Server product media now overrides the local gallery when present; local media/specs remain fallback while a server gallery is empty or the API is unavailable.
- Production product media is live through Spatie Media Library + the official Filament integration: ordered `product-gallery`, JPEG/PNG/WebP validation, 8 MiB and 5000×5000 limits, metadata-stripping re-encode, non-cropping/non-upscaling card/thumb conversions, and public delivery through `/backend/storage`.
- The production `media` table is migrated and the public-storage symlink is verified. The current 18 bootstrapped products still have zero server media rows until an authenticated administrator uploads real product images; Test 27 therefore continues to show the existing local fallback images without regression.
- A guarded additive Backend deploy lane is production-proven for create-only migrations/dependency changes. Backend Additive Deploy #3 created a consistent SQLite snapshot, applied exactly one additive media migration, verified the public storage link, passed all HTTP smokes, and cleaned temporary files.
- Customer Backend session + Magic Link core is live. Links are high-entropy, hash-only in SQLite, one-time, expiring, revocable, audited and rate-limited. Customer session state is separate from Filament admin auth and rotates the session identifier without clobbering admin authentication.
- Test 27 hydrates a real Backend customer session when present and no longer generates browser-only Magic Links. Production links keep the bearer token only in the browser hash fragment (`#/magic/<token>`), then consume it through a fixed same-origin POST endpoint; the token is not sent in the initial HTTP URL.
- Backend Code Deploy #9 deliberately rolled back when the first token-in-path production smoke exposed a real 404 routing incompatibility. Repair commit `10d040c7...` moved consumption to the fixed POST endpoint; Backend Code Deploy #10 PASS with guest customer session = 401 and GET on POST-only consume endpoint = 405.
- FTP Deploy #314 PASS delivered the repaired Test 27 auth flow; root deployment remained skipped.
- Persisted FavoriteShare/WhatsApp is live. New share links are server-backed, carry only a high-entropy bearer token in the browser fragment, store only SHA-256 token hashes in SQLite, preserve product order, validate active taxonomy/products and resolve through a fixed POST endpoint.
- Guest shares expire after 7 days; authenticated customer shares expire after 30 days and may be revoked by that customer. Public share creation/resolution is CSRF-protected + rate-limited; customer revocation requires the real Backend customer session.
- Test 27 no longer generates product-code-in-URL links. Old `?shared=v1:` links remain read-only compatible, while all new sharing uses persisted Backend links. The WhatsApp action sends the persisted share URL through the existing seller WhatsApp path.
- Favorite changes now attribute real customers using `currentCustomerId`; the old hard-coded Customer #1 bug is removed.
- Backend Code Deploy #11 PASS with FavoriteShare resolve route GET = 405; independent Production probe confirmed both FavoriteShare issue and resolve endpoints exist as POST-only. FTP Deploy #316 PASS delivered Test 27; root skipped.
- Read-only live browser acceptance with an intentionally invalid 64-character share token reached the persisted shared-favorites route and ended in the correct invalid/unavailable state without crash or legacy product-code sharing.
- Final browser-authenticated Test 27 Style Profile acceptance is still open but is non-blocking. A read-only check of the saved browser profile redirected to `/backend/admin/login`, so delivery does not rely on that session.

## Production backend — verified complete

The current production backend is no longer a planning-only or local-only implementation.

Verified:
- PHP 8.3.33 on LiteSpeed.
- PDO SQLite: PASS.
- SQLite3 extension: PASS.
- SQLite 3.53.4.
- Private SQLite file create/read/write: PASS.
- SQLite foreign keys: PASS.
- SQLite `VACUUM INTO`: PASS.
- Private application/data sibling outside `public_html`: PASS.
- HTTPS execution: PASS.
- Laravel 13.34.0 deployed under `/backend`.
- Host-only `.env` and APP_KEY remain outside Git and logs.
- Production SQLite database created outside `public_html`.
- Production migrations: PASS.
- Initial consistent SQLite snapshot: PASS.
- Core schema checks: users, products, customers, Style Profile tables, media table.
- Production image runtime requirements: GD + EXIF accepted by the guarded Media deployment preflight.
- Public product media link: `/backend/storage` active.
- Public backend smoke:
  - `/backend/` → 200
  - `/backend/up` → 200
  - `/backend/api/style-profile/staging` → 200
  - `/backend/admin/login` → 200
  - `/backend/api/catalog/categories` → 200
  - `/backend/api/catalog/products?per_page=1` → 200
  - `/backend/api/customer/session` → 401 for guest
  - GET `/backend/api/customer/magic-link/consume` → 405 (POST-only route exists)
  - GET `/backend/api/favorite-shares/resolve` → 405 (POST-only route exists)
- Public Laravel permissions normalized to LiteSpeed-safe directories `0755` / files `0644`; private data permissions were not widened.

## First production administrator — verified complete

A real production active-admin account exists.

- Account identity: `admin@armaghan.local`.
- No fixed/default password is committed or documented.
- Plaintext credential is not stored in the repository.
- Provisioning/recovery flow is fail-closed and tested.
- Active-admin policy and password hashing verification passed.
- Filament login route smoke passed.

Do not create another bootstrap admin unless the existing account is intentionally rotated/removed through an explicit administration decision.

## Test29 visual editor — deployed implementation (visual acceptance open)

Current Test29 editor capabilities inherited from delivered Test28:
- Admin-only visual editor launcher.
- Mobile non-modal resizable bottom sheet.
- Direct touch selection.
- Explicit chooser for nearby/nested targets.
- Structured element browser.
- Recoverable hidden targets.
- Text editing for registered locale-aware targets.
- Approved-token text/background/border controls.
- Hide/show and per-target reset.
- Contrast guard for explicit text/background token pairs.
- Browser-local autosave.
- Sanitized JSON export/import for manual portability only.
- Laravel Style Profile adapter.
- Sync status: local / checking / saving / synced / conflict / error.
- 900ms debounced authenticated server draft save.
- `expected_checksum` optimistic-concurrency protection.
- Explicit HTTP 409 conflict resolution.
- Staging Publish.
- Recent immutable version history.
- Restore-as-new-version behavior.

### Current Test 28 customer color state

Canonical approved palette:
- Brand Green: `#21946A`
- Brand Blue / logo-background blue: `#0714C2`
- Brand Mint: `#C8E3DB`
- Brand White: `#FFFFFF`
- Brand Gold: `#FFB514`

The old canonical blue `#151EDA` is retired for Test 28.

Current semantic defaults:
- Header/Footer/Hero brand chrome → Brand Blue `#0714C2`.
- Home light-mode page background → Brand White.
- Primary Home panel background → Brand Mint.
- `home.page` background is editable but the root itself cannot be hidden.
- `home.content` is separately hideable/selectable.

The current Test 28 source inherits the validated color/saveability implementation; Test 27 remains its frozen predecessor.

## Style Profile production persistence — verified server-side

Production Style Profile persistence has passed a live transactional acceptance test against the real production SQLite database.

Production acceptance Run `36878931948`: **PASS**.

Verified inside one outer transaction:
- draft save;
- first staging Publish;
- second changed staging Publish;
- Restore from the first version as a new immutable version;
- staging publication pointer update;
- ActivityLog writes.

Observed during the transaction:
- 3 new immutable versions;
- 3 new activity records.

The outer transaction was rolled back. Post-test logical state exactly matched pre-test state. Temporary public helper cleanup passed.

### Only remaining editor persistence acceptance

The server-side semantics are no longer uncertain.

The remaining acceptance is **browser-only**:
1. authenticate through the real Filament login at `/backend/admin/login`;
2. open Test29 as the authenticated administrator;
3. edit a registered target;
4. confirm the editor reaches server-synced state;
5. reload and confirm the draft persists;
6. verify the shared draft from another browser/device session;
7. Publish staging through the UI;
8. Restore an older version through the UI;
9. confirm CSRF/session behavior stays valid throughout.

Do not weaken authentication or add a bypass just to automate this final browser step.

## Backend domain state

Implemented models/foundation:
- User
- Category
- Subcategory
- Product
- ProductSpecValue
- SpecDefinition
- Customer
- FavoriteShare
- MagicLink
- ActivityLog
- StyleProfile
- StyleProfileVersion
- StyleProfilePublication

Implemented production-facing controllers:
- Public Style Profile read controller.
- Admin Style Profile controller.
- Public Catalog controller + API Resources for Category/Product reads.

Production catalog state:
- 3 active categories.
- 6 active subcategories.
- 18 active products initialized from the canonical MVP fixture.
- Public catalog filtering/search/pagination and managed-code metadata are live.

Customer session/Magic Link and FavoriteShare/WhatsApp HTTP flows are implemented and live. The customer-facing session API exposes only the bounded self-service profile subset; internal notes/user ownership are not returned or customer-writable. FavoriteShare resolution returns only ordered active product codes and share expiry metadata; it does not expose share-owner identity.

Product media ownership/upload is implemented and live. The public catalog returns a `media` array per Product and Test 28 prefers that server gallery when non-empty. Because the current production Products do not yet have uploaded server media, local media/specs remain the visible fallback. Test 28 still retains demo/local auth and local favorites storage only as review/resilience fallbacks; real customer sessions, Magic Links and newly generated FavoriteShare links are Backend-backed.

## Persistence policy

Current policy:
- SQLite is the primary Laravel database for local/dev/test/production.
- JSON is ordinary import/export/fixture interchange only.
- MySQL/MariaDB is optional later as a logical mirror/export/disaster-recovery target.
- Never dual-write normal live requests to SQLite + MySQL.
- Primary production backups use a consistent SQLite `VACUUM INTO` snapshot.
- Daily off-host backup is operational through GitHub Actions at `23 1 * * *` UTC with 14-day artifact retention.
- The plaintext SQLite snapshot is encrypted on the production host with AES-256-GCM before leaving the host; the public GitHub repository artifact contains only ciphertext plus a non-secret manifest.
- SQLite Off-host Backup #1 (`36974268704`) PASS. Artifact `armaghan-sqlite-backup-36974268704` is 337,663 bytes and expires 2026-10-16T06:35:35Z.
- The restore-drill job downloaded that uploaded artifact, decrypted it only on an isolated runner, verified ciphertext/plaintext checksums, `PRAGMA integrity_check`, `foreign_key_check`, full table inventory and critical row counts, opened/rolled back a write transaction, then discarded the restored plaintext.
- First-run encryption used the explicit documented fallback `ftp_password_kdf_fallback` because `ARMAGHAN_BACKUP_PASSPHRASE` is not yet configured. Add a dedicated backup secret as an operational P1; do not rotate away the fallback secret while retained fallback-encrypted artifacts still need recovery unless the old secret is retained securely.

## Remaining core delivery — estimated 1 bounded run + opportunistic browser acceptance

This estimate excludes open-ended new customer UI revisions. Browser-authenticated Style Profile acceptance and one real Filament product-image upload remain opportunistic parallel checks rather than blockers because their server-side foundations are already production-verified.

1. **Final end-to-end QA + handoff**
   - mobile/tablet/desktop;
   - RTL/LTR;
   - light/dark;
   - admin/customer permissions;
   - live catalog/media/auth/share paths;
   - backup/restore evidence;
   - deployment smoke and final delivery documentation.
   - mobile/tablet/desktop;
   - RTL/LTR;
   - light/dark;
   - admin/customer permissions;
   - backup/restore;
   - deployment smoke;
   - final customer changes and documentation.


## Highest-priority open items

P0:
1. Complete final end-to-end QA/handoff across responsive/RTL-LTR/light-dark/auth/share/backup/deploy paths.
2. Complete browser-authenticated Test29 Style Profile + one real Filament product-image upload + one real customer Magic Link acceptance opportunistically when a valid real admin session is available.
3. Keep code-only, additive and off-host-backup lanes green through final handoff.

P1:
- Add a dedicated GitHub Actions secret `ARMAGHAN_BACKUP_PASSPHRASE` and let future backups use it instead of the current FTP-secret KDF fallback. Retained fallback-encrypted artifacts still require the original fallback secret until they expire.
- No other core P1 blocker remains; optional acceptance/polish only.

P2 / optional:
- MySQL logical mirror/export with verification.
- Supabase only if a concrete managed-Postgres/Auth/Storage/Realtime need appears.
- Advanced analytics/orders/queues unless required for delivery.

## Recent authoritative runs

- Production Style Profile Acceptance `36878931948`: PASS.
- FTP Deploy #272: PASS after production acceptance merge; UI/root deploy skipped.
- FTP Deploy #273: PASS for final documentation; UI/root deploy skipped.
- Backend CI #30: PASS for first-admin provisioning tooling.
- FTP Deploy #270: PASS for first-admin provisioning merge.
- FTP Deploy #268: PASS for live Test 27 color/saveability update.
- Backend CI #31: PASS for Category/Subcategory Resources.
- Backend Code Deploy #2: PASS for first live taxonomy deployment after automatic rollback of failed Run #1.
- Backend CI #33: PASS for Product/Customer Resources.
- Backend Code Deploy #3: PASS; `/backend/up`, admin login, categories, subcategories, products and customers all HTTP 200.
- Backend CI #35: PASS for Public Catalog API + Test 27 Hybrid Sync implementation.
- FTP Deploy #295: PASS; Test 27 type-check/unit/build/deploy completed and root deployment was skipped.
- Backend CI #36: PASS; Backend Code Deploy #4 PASS with both public catalog endpoints HTTP 200.
- Backend CI #37: PASS for guarded catalog-bootstrap command/fixture.
- Backend Code Deploy #5: PASS; bootstrap command deployed with no migration/dependency drift.
- Catalog Bootstrap Production #1: PASS; pre-state 0/0/0, SQLite snapshot created, post-state 3 categories / 6 subcategories / 18 products, representative codes verified, helper cleanup PASS.
- Backend CI #39/#40: PASS for additive-deploy infrastructure and up-only additive migration validator.
- Backend CI #41: PASS on the pre-merge Product Media PR; official locked Spatie/Filament dependencies, media migration and feature tests all passed.
- Product Media merge: `4d8f660a06df7b4e4a340502d6d65255b41cc949`.
- Backend CI #42: PASS after merge.
- Backend Code Deploy #7: code-only deployment correctly skipped because Composer/migration drift was detected.
- Backend Additive Deploy #3: PASS — backup created, dependency changed=true, exactly 1 create-only migration applied, `public_storage_link=true`, health/login/products/catalog smokes all 200, temp cleanup PASS.
- FTP Deploy #307: intentionally failed before Test27 deployment because the anti-hotlink policy rejected an external-domain URL used only in a unit-test fixture; no `/t/27` mutation occurred.
- Test-fixture repair: `b3722d3f4643ee403972b7a03215339e5aa802ad`.
- FTP Deploy #308: PASS — immutable contracts, web-stock policy, TypeScript, Vue unit tests, Test27 production build and FTP smoke all passed; `deploy-t` PASS; `deploy-root` skipped.
- Customer/Magic Link PR #7 merge `e311d732...`; Backend CI #47 PASS; Backend Code Deploy #8 PASS.
- FTP Deploy #311 exposed a stale historical Test19 browser-Magic-Link assertion; future-proof repair `5b1bcffc...`; FTP #312 PASS.
- Backend Code Deploy #9 activated the follow-up release but correctly rolled back after production returned 404 for the token-in-path Magic Link smoke; rollback health + cleanup PASS.
- Magic Link routing repair PR #8 merge `10d040c7d1706d68a5018e1240c797011440000c`; Backend CI #49 pre-merge + #50 post-merge PASS.
- Backend Code Deploy #10 PASS — snapshot created, no drift, all CRUD/catalog smokes 200, guest customer session 401, fixed Magic Link consume route GET 405, cleanup PASS.
- Independent production probe reconfirmed customer session 401 and fixed Magic Link consume GET 405.
- FTP Deploy #314 PASS — Test27 customer-auth contract, TypeScript, Vue tests/build, FTP smoke and `/t/27` deploy PASS; root skipped.
- FavoriteShare PR #9 pre-merge Backend CI #51 PASS; squash merge `76f80179292f743cb54443e540602bba47c4d8bb`.
- Backend CI #52 PASS after merge.
- Backend Code Deploy #11 PASS — snapshot created, no dependency/migration drift; existing backend smokes remain green and FavoriteShare fixed resolve route GET returns 405; cleanup PASS.
- Independent production probe: GET `/backend/api/favorite-shares` = 405 and GET `/backend/api/favorite-shares/resolve` = 405, confirming both fixed POST endpoints exist.
- FTP Deploy #316 PASS — Test27 FavoriteShare source contract, TypeScript, Vue unit tests/build, FTP smoke and `/t/27` deploy PASS; `deploy-root` skipped.
- Live read-only invalid-token acceptance PASS on `/t/27/#/favorites/share/<invalid-token>`: shared route loaded, server resolution attempted, invalid/unavailable shared-list state rendered, no crash or legacy local-code share.
- Backend CI #53/#54 pre-merge and #55 post-merge: PASS for Test28/off-host-backup hardening.
- Test28 hardening squash merge: `6593f6124bfccfd25ae5899d2690608940214905`.
- SQLite Off-host Backup #1 (`36974268704`): PASS — production `VACUUM INTO`, AES-256-GCM encryption before transfer, encrypted artifact upload, temp cleanup PASS.
- Restore drill in the same workflow: PASS — downloaded artifact digest matched; decryption, plaintext checksum, integrity check, foreign-key check, table inventory/counts and write-transaction rollback all PASS; restored plaintext not persisted.
- FTP Deploy #318: stopped before build/deploy on a stale Test26 current-active-test assertion; Test26/27/root remained untouched.
- Follow-up `39bd08346420a74bd217ee908c6782c7403da7f1`: future-proofed only the historical Test26 contract and added the Test28 release marker.
- FTP Deploy #319: stopped before deployment because two session unit-test fixtures still wrote Test27 browser keys; runtime source was already correctly namespaced Test28.
- Follow-up `3158ffbbcd1ad7fe95cf3c096d0cf576b1b8cfde`: aligned those fixtures with Test28.
- FTP Deploy #320: PASS — frozen Test26/27 contracts, Test28 visual/auth/share contracts, backup safety contract, Python syntax, TypeScript, 41 Vue unit tests, Test28 production build and FTP smoke PASS; 112 files uploaded; `deploy-t` PASS; `deploy-root` skipped.
- Independent live verification: Test28 and frozen Test27 both load successfully; launcher lists Test28 first.
- FTP Deploy #321: failed before any deployment because the historical Test26 rule-text assertion still expected the exact freeze range 01–26 after Test27 was frozen.
- Contract-only fix `72a45224e0bd6fd6547f30f2fa9983e6f1424a0b` made the Test26 freeze assertion range-aware without changing Test26/27 runtime content.
- FTP Deploy #322: PASS; full static QA/Python checks passed, frontend build intentionally skipped, `deploy-t` and `deploy-root` skipped.

## Rules for the next run

1. Read this file first, then `docs/HANDOFF.md`, `docs/BACKLOG.md`, `docs/PROJECT-RULES.md`, and the shared lock.
2. Do not repeat production SQLite activation; it is complete.
3. Do not repeat first-admin bootstrap; one active admin already exists.
4. Do not claim Style Profile server persistence is pending; its production service semantics are verified.
5. The remaining Style Profile task is browser/session/CSRF acceptance.
6. Keep Test 26 immutable.
7. Keep Tests 01–28 immutable. Test 29 is the only active mutable UI lane; use only `armaghan:test29:*` browser-state keys.
8. Never store production plaintext credentials in Git, docs, logs or artifacts.
9. Do not rebuild product-media ownership, Customer/Magic Link, FavoriteShare/WhatsApp or off-host backup/restore; all are live. The next P0 is final end-to-end QA + delivery handoff.
10. Do not claim the 18 current Products have server media yet: their last verified API `media` arrays were empty and Test 29 retains local media fallback until an admin uploads images. Recheck current catalog data before any new media-state claim.
11. Use the guarded additive lane for future approved create-only migration/dependency changes; ordinary Backend changes stay on the code-only lane.


## 2026-10-02 bounded documentation reconciliation

- Compared canonical status, latest handoff, backlog, Test28 hardening audit and released shared lease with main `9ee3a206...`.
- Corrected stale next-run instructions that still called Test27 mutable and off-host backup pending. Historical deployment evidence remains unchanged.
- GitHub Actions run `36975429480` for the inspected main head is completed/success; this is prior-run evidence, not a new browser acceptance.
- No live multi-device or authenticated browser acceptance was performed in this documentation run. Final QA remains open; do not infer completion from existing unit/build/route checks.

## 2026-10-02 live Test28 guest acceptance and dark-title repair

Inspected source baseline: `cfb28307e3be1c56e54a210fcc211ab8f1323a31`. Shared write lease: `codex-20261002-live-qa`. Public browser viewport: 1363 × 936 CSS pixels.

| Check | Direct evidence | Result |
|---|---|---|
| Desktop Home / Products | Home rendered; 18 products rendered with local image fallback; no horizontal overflow in observed viewport | PASS for observed viewport |
| Product search / category filtering | Code 11001 returned 1 product; Baby returned 6; clearing returned 18 | PASS |
| Product details | Specs opened and closed; focus returned to invoking control | PASS |
| Locale direction on Products | en/ltr; fa/rtl; ar/rtl; ckb/rtl; no observed horizontal overflow | PASS for Products only |
| Guest favorites | Initially empty; added 11001; survived reload; removed test selection and returned to empty | PASS for browser-local guest persistence only |
| Invalid persisted-share route | Synthetic all-zero token reached generic invalid/expired state without crash | PASS; valid issue/resolve/WhatsApp not newly tested |
| Real admin session | Filament login form displayed; no authenticated session available | OPEN; no login bypass or credential change |
| Dark normal-size headings | Green #21946A on card #1E2024 measured 4.279:1 | FAIL before repair |
| Mobile/tablet, valid customer link, admin editor/upload | Not performed; supported browser API has no viewport-resize control; RC has no connected devices | OPEN |

Repair: change only the dark `--role-heading-strong` default to approved Brand Mint #C8E3DB. Light defaults, explicit editor overrides, brand tokens and frozen Tests 01–27 stay unchanged. Mint/card contrast is 12.015:1. Numeric regression coverage resolves actual CSS defaults and requires >=4.5 on dark page/card/input surfaces; the new check fails on original source and passes after repair.

| Rank | Dark title method | Score | Reason |
|---:|---|---:|---|
| 1 | Approved mint through existing semantic heading role | 9.5 | Strong measured contrast; one declaration; preserves palette and override priority |
| 2 | Approved white through heading role | 9.0 | Readable but less color differentiation |
| 3 | Mix green with white | 8.0 | Adds another combination to verify |
| 4 | Lighten dark surfaces | 6.0 | Larger visual scope |
| 5 | Increase title sizes | 4.0 | Alters layout to address color failure |

Selected automatically: option 1. Standard: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (normal text >=4.5:1). Responsive simulation is not equivalent to real hardware: https://developer.chrome.com/docs/devtools/device-mode.

Next: confirm guarded Test28 build/deploy and fresh live mint computed color; complete mobile/tablet and authenticated acceptance when available. Do not close broad final-delivery checklist from this partial desktop evidence.

### Verified closeout for this bounded run
- Implementation commit: `88d4172e50413dec3d8951ba093535894b659db4`.
- FTP Deploy #325, run `37001349371`: QA, type-check, 41 Vue tests, active Test28 build, FTP smoke and deploy-t PASS; deploy-root SKIPPED. Frozen snapshot guard PASS for all 27 frozen tests.
- Fresh live browser read after deployment: heading/category/product title RGB(200,227,219), card RGB(30,32,36), no horizontal overflow at 1363 CSS px; repaired default is live (12.015:1 on card).
- Fresh guest request to `/backend/admin/products` redirected to `/backend/admin/login`; no authenticated-admin acceptance is inferred.
- Additional observed copy follow-up: Persian Home still displays the English eyebrow "Why Armaghan?". Keep the broad multilingual Home acceptance open and localize that label in the next bounded fix.
- Mobile/tablet and valid customer/admin/share/WhatsApp end-to-end acceptance remain open. This run advances partial final QA; it does not declare final project delivery.


## Owner-authorized root Test29 release — 2026-10-02
Owner explicitly authorizes root index replacement with selected Test29 while preserving /t. Independent selector: config/root-release.json. Tests 01–28 remain frozen; Test29 is mutable. Requested eyebrow/producible defaults and real Filament navigation are included. Root deployment and guest-auth readiness verified PASS; Google credential activation remains OPEN. Google requires owner Cloud credentials; no real login acceptance is claimed.

Google customer signup/sign-in implemented using official Socialite with a create-only identity table and eleven backend security cases. Root hides local demo password/signup and ignores browser-only admin roles; real customer sessions remain authoritative. Backend additive deploy PASS; real Google credentials are still absent; never claim live Google login before actual provider verification.

### Verified deployment closeout
- Repair source commit: 8676b469d0159848f775689c55b7286e35cc932f; corrected test request commit: ad02b2e50ad5e6dd70196533a700c10a947a26b9.
- Backend CI 37029811115 PASS: 51 tests / 362 assertions, dependency audit and secret hygiene PASS.
- Backend Code Deploy 37029811169 PASS: pre-swap SQLite backup created, no dependency/migration drift, health/admin/catalog smokes 200, guest session 401, POST-only endpoints 405, temporary cleanup PASS.
- FTP QA 37029811251 PASS; root and numbered UI deploys skipped. No frontend/frozen version files changed.
- Independent live cancellation probe now returns HTTP 302 to https://armaghantrading.com/#/tracking?auth_error=google (before repair: /backend/#/tracking).
- First attempt was safely stopped before host deployment by two test-harness 404s: forced production URL root also prefixed the test request. Using explicit localhost test request URLs keeps the /backend URL generator simulation intact; all tests now PASS.
- Real Google signup/repeat login still requires owner confirmation; no actual-account login success is inferred from cancellation/automated tests.

- Independent numbered-path probe: start at /backend/auth/google/redirect?return_path=/t/29/, cancel with the same cookie jar, return HTTP 302 to https://armaghantrading.com/t/29/#/tracking?auth_error=google. Provider enabled:true and guest session 401 remain verified after deploy.

### Explicit owner direction for the NEXT run — 2026-10-02 21:48 Tehran

Preserve the polished administration interface developed in the numbered tests and connect that same structure/styling to real Laravel services. Do not replace it wholesale with default Filament screens or recreate its appearance. This work begins after the current login/admin/badge/footer run is completed.

- Inventory existing admin sections and retain their approved layouts/components.
- Add real server-authoritative admin-session/read permissions; never trust browser-local admin role.
- Migrate one vertical feature at a time (product CRUD/media, customer management, device settings/editor), keep API writes allowlisted, CSRF-protected and authorized, and expose real loading/errors.
- Remove demo data/write paths from production admin; preserve frozen snapshots and reversible review alternatives.
- Existing Filament remains the operational access/fallback while the custom interface is integrated. Reuse canonical Eloquent/media/customer/style services; avoid parallel data stores.
- Prepare a bounded five-option decision and checkpoint at the delivered commit before implementation. Acceptance must include actual authenticated writes/reload; local visual resemblance alone is insufficient.


### Current-run deployment closeout — 2026-10-02
- Delivered runtime commit: 35dabd38d557e7b40567cdfafe863ecd63be34b8. Backend CI #61: 63 tests / 473 assertions PASS; Backend Code Deploy #17 PASS. FTP #346: QA, smoke, Test29 publish and root promotion all PASS. Published HTML/JS/CSS checksum verification PASS; /t launcher puts active Test29 first, /t preserved.
- Live root refreshed and observed script /t/29/assets/index-DhRFzVDI.js (CSS index-DAjvviV3.css). Root and Test29 show sign-in/signup tabs, password confirmation/strength guidance, Google button, administrator shortcut, and no direct-link login tab. Administrator shortcut resolves to https://armaghantrading.com/backend/admin/login with real Email/Password form.
- Live computed styles: seven producible labels have transparent background, 0px border, gold rgb(255,181,20), weight 400. Footer brand is last after columns, physical right/end alignment, logo approximately 110.4px square (6.9rem, +130%); no desktop horizontal overflow.
- Read-only live probes: Google enabled true; guest customer/security 401; login without CSRF 419; administrator login page 200. No production signup, password change, owner sign-in or authenticated logout was performed by the agent. Actual owner Google provisioning/private password setup, authenticated acceptance and full mobile/tablet QA remain OPEN. Password reset/email-verification delivery remains unconfigured; do not describe the whole backend as feature-complete.
- NEXT run remains the owner's explicit preserved-design Laravel administration integration above; do not substitute default panel styling for the approved custom test interface.


### Custom administration integration follow-up details
- Product migration must map by backend IDs/codes explicitly; never merge server record IDs into browser fixtures. Preserve existing ProductEditorPanel code/category inference and four-language fields, but validate canonical taxonomy and ProductSpecValue relations server-side. Reuse SanitizeProductMedia and product-gallery collection; do not persist compressed browser data URLs as canonical images.
- The transport reuses the existing same-origin CSRF retry handling; no extra authentication/token storage layer. A stale-positive administrator identity is cleared on failed recheck; save failure preserves draft and never reports success. Security tests include actual isolated SQLite create/edit/reload/deactivation, account ownership restrictions and logout session isolation.
- GitHub concurrency keeps one running and one pending run; a newer pending run can replace an older pending run even with cancel-in-progress:false. Do not assume a canceled frontend-only commit will be deployed by a later root-only commit. Final publication therefore explicitly changes frontend and root revision together at 429698496f643137f89416b42f43d1ea601b2077; verify both final deployment jobs before closeout.


### Verified custom admin closeout — 2026-10-02
Runtime: 429698496f643137f89416b42f43d1ea601b2077 (backend source 7812c241f7cb5a3997fe3bf4767396e3c3977fb9). Backend CI 70/538 PASS, frontend 53/14 PASS; FTP #351 all jobs PASS. The custom route is https://armaghantrading.com/#/admin, retained at /t/29/#/admin. Initial live guest screen shows login-required guidance without any customer table. Final root loads the final bundle; no authenticated browser or mobile acceptance is inferred.
First owner Google login still proves ownership and opens private account security; its management link now targets the preserved custom route. Real password admin sign-in routes there too. The stock Filament panel remains available for product/media operations until their existing custom forms are connected in the next slice. Do not claim all custom administration is migrated or production writes were acceptance-tested with the actual owner's browser.
