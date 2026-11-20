# Local delivery verification

Baseline website verified 2026-10-06; final hero revision verified 2026-10-07 against the production preview at `http://127.0.0.1:3100`. Deployment is excluded. The final motion gates below supersede the baseline test count.

## Baseline build gates - 2026-10-06

| Gate | Result |
| --- | --- |
| `yarn test` | PASS, 17 tests across 2 files |
| `yarn typecheck` | PASS, strict TypeScript |
| `yarn lint` | PASS, zero errors and warnings; rerun after final responsive correction |
| `yarn build` | PASS, final responsive correction compiled and Next's TypeScript stage passed |
| Root directory convention | PASS, app/components/lib at root, no src, @ alias resolves to root |

The focused form suite is the full unit suite in this new project. Provider I/O is mocked. Tests cover bounded input, header injection, consent, origins, payload limits, spam timing, rate limits, unconfigured providers, SMTP acceptance/error results and Mailchimp pending/existing-member behavior. Source/convention tests cover root structure, legal dates/sections and all six sitemap routes. Veronica additionally checked mocked production email/network scopes and fail-closed missing trusted IP/origin.

Initial dependency downloads encountered Windows cache/network interruptions. A stable isolated cache resolved installation. TypeScript 5.9.3 and ESLint 9 are compatibility constraints of the installed Next lint tooling. Native Next compilation required execution outside the restricted Windows sandbox; the preview stays on loopback. A later normal-environment Yarn version check hit an automatic approval-review timeout. The existing cached Yarn 1.22.22 was verified without escalation; no work remains blocked by that timeout.

## Baseline visual and interaction gates - 2026-10-06

- All six public routes captured and inspected at 1440px desktop and 390px mobile. No horizontal document overflow. All captured imagery loaded.
- Homepage additionally checked at 320px, 768px and 720px. At 1440px, the phone extends 78px below the hero and service labels clear it by 24px. At mobile widths the overhang is 58px and service labels clear it by 42px. At 768px, labels clear it by 32px.
- Both mobile hero buttons intersect the lower phone, use an opaque charcoal surface and sit above it. Neither desktop/tablet button intersects the phone. Visible action buttons meet their 44px/48px minimums.
- Extra 720px inspection found copy touching the phone. Fluid mobile hero height corrected it. Rechecked copy-to-phone clearances: 44.91px at 320, 73.97px at 390 and 53.28px at 720. Updated screenshots received a second Ben PASS.
- Keyboard verified on the rebuilt preview: Enter opens the mobile menu, Tab enters Services, Escape closes the menu and restores focus. Disclosure precedes its links in the DOM.
- The How it works action navigates to the correct homepage section. Become an agent opens Contact with agent enquiry selected and Agent enquiry subject populated.
- Contact and newsletter visibly show unavailable states without credentials; submit controls are disabled. No false delivery/subscription success is displayed.
- Metadata/canonicals inspected for all routes. Sitemap has six URLs; robots and styled 404 are present. Restored the source policy's cookie-information link.
- Browser error/warning logs were empty during final route review. Intentional missing-page requests return 404.

Screenshots and DOM measurements: `.impeccable/review/website/`. Chat-facing copies: `C:/Users/JclinchSunny/Documents/Codex/2026-10-06/ana/outputs/website/`. Each route has a desktop/mobile JPEG; Home also has 320, 720 and 768 captures. `browser-checks.json` retains observed measurements; final Home observations are marked `phase: final`. Copy clearance is a vertical measure relevant to mobile; desktop copy and phone are side by side.

## Independent reviews

**Ben: PASS.** Inspected all fourteen initial corrected route/breakpoint screenshots, then the updated 320/390/720 Home captures. No remaining blocking visual findings. Typography, spacing, uniform buttons, legal layouts, real leader photographs and approved Signal composition are coherent. Key source text contrast measured 4.70:1 to 15.86:1. The mobile disclosure-order concern was corrected and parent keyboard verification completed.

**Veronica: APPROVED for local delivery.** Rechecked newsletter error contrast (10.83:1), error associations, server field errors, restored legal link and documented production boundary. No remaining required security rework.

## Final hero revision - 2026-10-07

| Gate | Final result |
| --- | --- |
| `yarn test` | PASS, 31 tests across four files; latest run 6.39s |
| `yarn typecheck` | PASS, 27.32s |
| Separate `yarn lint` | PASS, no warnings/errors, 64.67s |
| Separate `yarn build` | PASS, 43.90s; all public routes and API handlers built |
| Independent reviews | Ben PASS after tablet/mobile label corrections; Veronica APPROVED for controller and preference |

The additional suites cover readiness, visibility, viewport suspension, reduction changes, unsupported/setup-failure fallback, cleanup, storage denial, cross-tab changes and key clearing. Veronica independently passed eight hero tests and six preference tests. Provider I/O remains mocked. Windows sandbox Vite cache failures resolved in a normal execution context; the full final suite passed without changing the tests.

The hero pause button and illustrative-product caption are absent. Continuous motion remains the default, with a labelled, focusable 44px Reduce motion preference in the footer. On the actual hydrated production preview, checking it set the hero to static, removed phone animation and persisted after reload. Keyboard Space unchecked it; focus remained visible, motion paused at the offscreen footer and resumed on return to the hero.

All six route screenshots at 1440/390 were independently inspected. No missing agreed page content was found. About's lazy leadership photographs were loaded by scrolling before its final capture. Screenshot dimensions are checked during evidence packaging. Final production Home measurements explicitly assert the requested width before saving at 320, 390, 720, 768 and 1440; no horizontal overflow was found.

Twenty-five clean controlled frames inspect Start, phone high/low and emblem high/low at those five widths. At the lowest phone position the service clearances are 39px on mobile, 26px at 768 and 18px at 1440. Mobile CTAs retain their opaque, stationary layer. Tablet clipping/title overlap was fixed with a narrow angular flow at 768 through 1023. Restricting scene stacking to tablet also restored complete mobile marker visibility. Ben reviewed the corrected phone/emblem endpoint packet and found no remaining visual blockers.

Controlled state checks use the real compiled controller and preview HTML/CSS in a local review clone, with Next hydration removed. Simulated hidden state held the exact computed phone position across observations and resumed running when released. Simulated reduction and unsupported fallback rendered static. The busy-main-thread control ran for 1500ms with the hero in view; motion was running afterwards and its position advanced. This establishes recovery, not a frame-rate benchmark or performance on a physical slower phone.

Evidence: `.impeccable/review/hero-motion/final/`, mirrored from `C:/Users/JclinchSunny/Documents/Codex/2026-10-06/ana/outputs/hero-motion-final/`. Geometry JSON and SHA-256 manifest accompany route/endpoint JPEGs. The short `hero-loop.gif` records forty actual browser screenshots over approximately twelve seconds, encoded with observed timing. Its sampling rate is not a measurement of the website's animation FPS. Historical pre-revision captures remain separate.

Live OS preference changes and real hidden-tab behavior have unit coverage and controlled signal simulations, but were not exercised by changing the operating system or physical browser-tab visibility. A genuinely JavaScript-disabled browser was not available; static fallback was exercised through the review clone and server-rendered composition checked in source. Screen-reader operation, genuine 200% zoom and physical-device performance remain explicit launch checks.

See LAUNCH-CHECKLIST.md for remaining configuration, legal-owner review, authorized real-provider tests and separate deployment. No public page content remains pending in the agreed six-route scope.

## Practical limits and launch dependencies

Screen-reader operation and genuine browser 200% zoom were not independently verified. The browser control did not change zoom when keyboard shortcuts were attempted; 720px reflow and required 320px behavior were checked without claiming that as genuine zoom. Reduced motion is reviewed in source rather than exercised through an unavailable browser preference control.

SMTP credentials/verified sender, existing Mailchimp audience settings, exact production origin, shared rate limiter and a verified trusted reverse proxy remain launch dependencies. No real messages or subscriptions were sent. Provider-confirmed states are tested with mocks; SMTP acceptance is not proof of inbox receipt. Generated phone and contextual people remain illustrative. Legal source inconsistencies are recorded separately in `content/SOURCE-NOTES.md`.

No deployment, account mutation, Git initialization, commit or push was performed. Original project documents and mockups remain intact.

## Cloudflare preparation - 2026-10-09

Tests34/34, strict typecheck, separate lint/build, OpenNext build and Wrangler deployment dry-run passed. Compressed Worker size1303.76KiB;56 assets. Local six-route/assets/404/unconfiguredAPI HTTP evidence is in the chat workspace outputs/cloudflare-deployment/local-http.json. Windows Workers preview failed with ERR_RUNTIME_FAILURE and is explicitly not a pass. Public edge/runtime and refreshed desktop/mobile screenshots remain pending deployment.

Cloudflare configuration targets zebra.jclinchtech.com only. User-authorized publish was blocked by automatic approval review before token creation: the dashboard has no existing token and defaults to a broad persistent deployment credential. Owner choice of restricted token or approval of documented default scope is pending. No Worker/DNS/token created; no credentials or real form tests performed.

## Verified hero update: 2026-10-11

- New owner-confirmed access headline and Transact with ZebraWallet tagline implemented. Four 4px payment paths and 14px highlights enter/leave the handset; static Wallet/Send money/Pay bills/Airtime labels remain complete. No new dependency or controller/API change.
- Independent review found mobile label occlusion and missing tablet overhang. Corrected Airtime positioning above the CTA and lowered tablet phone artwork. Actual browser inspection caught overflow from translated full-size track layers; contained the decorative layer, preserving foreground labels and phone overlap.
- Gates passed: full tests 34/34 across five files, strict typecheck, final separate yarn lint 110.29s and yarn build 170.32s. Final build performed TypeScript validation and generated all six public routes plus APIs/metadata routes. No source change followed these final gates.
- All six final local production pages returned 200; the homepage contains the new copy. Production preview: http://127.0.0.1:3104/. Screenshots at asserted 320/390/720/768/1440 viewport widths show loaded artwork, clear labels/buttons/service headings and no horizontal overflow. A delayed viewport change was detected and the 768 capture was retaken at its asserted width.
- Twenty-five controlled animation frames inspect Start, phone high/low and emblem high/low at all five widths. Ben independently inspected the five production captures and twenty extrema frames: final PASS. Runtime preference checks are Stark's observations; clone endpoint frames are visual simulations, not real OS/tab tests.
- Real hydrated preview: reduction sets static and removes animations, keyboard Space changes the preference, offscreen motion pauses and resumes on return. Production reduction independently checked; continuous motion restored. Mobile menu and Escape/focus restoration passed. Source controller unit coverage remains intact. Actual OS changes, physical-device performance and real hidden-tab suspension were not newly exercised in this cosmetic revision.
- Evidence: .impeccable/review/hero-flow-oct11, SHA-256 mirror manifest, geometry/HTTP JSON, BEN-REVIEW.md and a sampled production-browser GIF using observed frame timing. Raw captures/timing remain in the chat workspace outputs/hero-flow-oct11. This is not an FPS benchmark.
- Historical deployment correction: Sunny approved the default token and initial Cloudflare deployment succeeded October 9. Existing public-http.json confirms six 200 routes, correct exact-domain canonicals, security headers, images and styled 404. Unconfigured Contact was unavailable; origin-less API probes returned 403, not provider success. The earlier approval-pending note is superseded. The October 11 revision has not been committed, pushed or deployed. Provider configuration/live tests and owner/device checks remain in LAUNCH-CHECKLIST.md.

## Public statistics verification - 2026-10-15

- Added a homepage summary after feature-phone banking and before the agent invitation, and public `/statistics/` with metadata, sitemap and footer link. Both explicitly disclose fictional demo data and simulated updates. Existing hero and phone overlap retained; no new dependency or imagery.
- Focused reporting/controller regressions and full suite passed: **56/56 tests across seven files**. Strict `yarn typecheck` passed (257.37s). After the final CSS correction, separate `yarn lint` passed (63.47s) and separate `yarn build` passed (54.60s). Local production HTTP checks returned 200 for all seven public routes with Statistics footer navigation.
- Final in-app captures at asserted widths **320, 390, 768 and 1440px** cover both Home and Statistics. Geometry recorded no horizontal overflow, loaded homepage images, correct section order, aligned numeric baselines and 44px controls. Gold bars gained a contrasting outline. Eight final full-page captures plus a focused homepage capture are retained with geometry and SHA-256 manifest under `.impeccable/review/statistics-oct15`.
- Real hydrated UI: homepage pause retained its exact timestamp for 346615ms and resumed; 30-day daily selection/table exposed 30 data rows; keyboard chart inspection returned exact dates/counts; availability table exposed 30 intervals; explicit refresh advanced the sample while remaining paused. Existing footer reduced-motion setting stopped hero motion and was restored. Statistics preview console returned zero warnings/errors.
- Independent source security review approved exact-kobo formatting, temporal/provenance validation, cancellation and late-request fencing. Independent Impeccable visual review initially found staggered metric values at narrow/tablet widths; fixed label space to 64px desktop/tablet and 60px mobile, recaptured all eight views, and received final **ship** disposition with that finding resolved and no visible regression from the correction batch.
- Reporting tests cover WAT day/week boundaries, exact monetary precision, snapshot/availability consistency, schema failures, period-related fixtures, serial loading, pause/resume, visibility suspension, manual refresh and stale requests. Failure states are tested against controlled providers; the successful demo does not normally enter them. No live API endpoint or fallback is invented.
- Scope limits: local production Next preview only, not Cloudflare edge verification. No real API integration, real monitoring, banking/customer records, provider transmission, publication, commit or push. No physical-device, measured slow-device/FPS, real OS preference-change or screen-reader claim. Hidden/offscreen lifecycle is controller-tested; this report does not claim a real hidden-tab device run. Existing dev-only image width warnings predate this change.
- Design contract and integration requirements are in STATISTICS.md. Existing DESIGN.md/shared tokens remain the visual authority; PRODUCT.md records the explicit fictional-reporting exception. Preview retained at http://127.0.0.1:3104/statistics/.

## Documented live statistics API - 2026-10-21

- Replaced the local simulated statistics source with the documented production site-proxy API, `https://zebrawallet.org/stats-api/snapshot` and `/stats-api/stream`. Both Home and Statistics server-render from the snapshot request; browsers consume a validated SSE stream through `/api/statistics/stream/`. The attached sample payload is now an exact test fixture only and is never rendered.
- The normalizer maps documented scalar and series fields to the shared aggregate model; parses RFC3339 instants and date-only values at WAT midnight; converts decimal NGN to integer kobo; validates ranges, ordering and reporting windows; and preserves sparse customer/availability series without invented points or lines across gaps. Thirty-day daily selection remains present but disabled until 30 daily records are returned.
- Failure is explicit: no sample fallback; unrecognized HTML, invalid JSON/SSE, oversized bodies and network errors are rejected. Last validated live data is retained during stream reconnects. The same-origin relay uses the fixed upstream URL and does not forward visitor authorization/cookies.
- Current external state was checked read-only: the snapshot URL returned HTTP 200 `text/html; charset=UTF-8` and the WordPress home page, not the documented JSON. The local SSE relay returned generic HTTP 502 for the upstream's non-SSE response. Consequently the real service figures and update stream could not be verified; UI correctly shows unavailable/reconnecting.
- Verification: **52/52 tests** across 10 files, strict TypeScript, separate `yarn lint`, and separate `yarn build` passed. Local production HTTP and in-app browser verified unavailable values, four empty chart states, disabled 30-day control, home summary link, desktop/mobile layouts and no horizontal overflow at 389/768/1440 CSS px. The viewport harness enforced a 358px minimum, so exact 320px was not asserted. API failure behavior was exercised against the actual upstream. No live figures were returned and no provider data was altered. At the time this verification entry was written, the change had not yet been deployed; the later October 21 release is recorded below.
- Security review (in-thread): fixed outbound origin, bounded JSON body, strict content types, no visitor-header forwarding, allowlisted aggregate normalization, no credentials, no cache, no mock fallback. This blocks arbitrary upstream selection and response confusion; it does not authenticate or independently establish the authority/truth of public metrics. Residual risk: the upstream currently serves HTML at the documented endpoint and remains unavailable.
- Visual review (in-thread): PASS for the preserved Signal/01 hierarchy and empty/unavailable states at 389/768/1440; compact 2-column mobile summaries, four empty chart sections, visible reconnection status, disabled 30-day control. No horizontal overflow or mock copy. Exact 320 CSS px, physical device, actual valid-data chart rendering and real screen-reader checks remain unverified.

### Statistics controls cleanup - 2026-10-15

- Removed the demo badge and public Pause/Resume/Refresh controls from the shared Home/Statistics component, including unused icon imports and button/badge CSS. Retained automatic visible/in-view simulation, sample timestamp, chart period/table controls, error retry and detailed fictional-data footnote. Controller/data provider unchanged. Existing dirty statistics implementation preserved.
- Verification: full56/56 tests; strict TypeScript; separate lint/build passed. In-app production screenshots at389/1440 confirm both pages have no removed badge/buttons, no horizontal overflow and readable sample timestamps. Mechanical design detector returned no findings. Changes inspected in-thread for unintended network, credential or data-handling changes; none introduced. No new tests for this low-impact presentation removal.
- Preview retained at http://127.0.0.1:3104/. Evidence: .impeccable/review/statistics-controls-oct15. Root log, STATISTICS/PRODUCT and verification records updated alongside project vault note, Resources index and current daily. No commit, push, external provider submission or deployment.

## ZebraWallet published; Statistics hero spacing corrected - 2026-10-15

- Sunny authorized upload to zebra.jclinchtech.com and specifically approved a new reduced-scope deployment login. Published initial release32c75fd8-fa94-4017-b52f-cb6c0e9ad37b, then corrected hero-to-metrics spacing at Sunny's request and published final version **dd7d9be7-804c-44f1-ad0b-fb5b76143abf**. Final site: https://zebra.jclinchtech.com/statistics/.
- Fixed a desktop selector joined accidentally during badge-style removal. .statistics-content now applies96px top padding desktop and56px below768px. Homepage/hero artwork, charts, data and removed badges/buttons remain as agreed. No new dependency or test mirroring CSS; measured layout is the regression check.
- Verification: full56/56 tests, strict TypeScript, separate lint/build; OpenNext packaging and Wrangler bundle dry-run; all seven final public routes200 with correct canonicals, ten sampled assets200, sitemap Statistics entry and404. Actual in-app desktop/mobile gap measurements and screenshots saved in .impeccable/review/statistics-spacing-oct15. Mechanical detector returned[]. Physical-device/screen-reader/FPS checks remain unclaimed. Real statistics APIs remain unconnected and sample disclosure retained.
- Release method: approved OS-keyring OAuth with account/user/zone read and Workers scripts/routes write only; no credentials or login codes recorded. Device flow succeeded after localhost flow failed to establish a usable login. OpenNext Windows deploy wrapper's local workerd failed; verified prepared static-cache bundle published via direct Wrangler. No paid binding/plan change, unrelated DNS/resource mutation, Git commit/push or provider message/subscription.
- Docs: current deployment/README/launch status and STATISTICS/verification updated. Root log, ZebraWallet project note, Resources index and daily note synchronized. Direct Worker publication does not update the remote Git source; future Git-triggered builds may use older remote code until separately authorized synchronization.
- Lesson: when removing compound CSS rules, preserve selector boundaries and verify computed sibling-section padding; a DOM content check alone does not establish spacing. On this Windows host, use approved device OAuth and direct prepared-bundle publication instead of relying on the OpenNext local runtime wrapper.

## Live statistics deployment - 2026-10-21

- Published the current reviewed working tree to Cloudflare Worker `zebrawallet-web` at `https://zebra.jclinchtech.com`; version ID `8df94831-c66b-4431-bcc9-ab051bae3286`.
- `yarn cf:build`: passed, including production compile/type validation and OpenNext packaging. `yarn wrangler deploy --dry-run`: passed; bundle 4820.87 KiB / 1313.58 KiB gzip, 59 assets, existing Assets binding and the two configured variables only. `yarn wrangler deploy` with the previously authorized login and `OPEN_NEXT_DEPLOY=true`: passed.
- Public requests returned HTTP 200 for `/`, `/about-us/`, `/contact-us/`, `/privacy-policy/`, `/terms-of-service/`, `/account-deletion/`, `/statistics/`, `/sitemap.xml`, and `/robots.txt`. Page titles and expected homepage copy were present.
- Live Statistics HTML included its unavailable state and did not contain demo/simulation labels or an `₦0` fallback. Public `/api/statistics/stream` returned generic HTTP 502. The documented upstream `/stats-api/snapshot` returned HTTP 200 `text/html; charset=UTF-8`, not JSON; no real statistics could be verified.
- No real provider message/subscription, customer data access, DNS/account-plan change, commit or push. The API owner must correct the upstream proxy before live values can appear. Direct Cloudflare publishing does not update the remote Git source.
## Statistics upstream host clarification - 2026-10-22

- The API team confirmed the upstream host as `https://web.zebrawallet.org` and stated the website server should proxy it. The app source now uses this fixed origin for the documented snapshot and SSE paths, while the existing stream handler remains a same-origin server relay.
- Read-only GET checks returned HTTP 404 for `https://web.zebrawallet.org/stats-api/`, `/snapshot`, `/stream`, and all tested trailing-slash variants. No API payload or live statistics were received. Deployment is held until the API owner confirms and exposes routes that return the documented JSON and SSE contract.
- Verification after the host change: 52/52 tests; TypeScript; ESLint; Next production build with Webpack (Turbopack worker launch fails in this Windows environment). OpenNext Cloudflare build still invokes the default Turbopack build and fails when its child worker exits, so no fresh Wrangler dry-run was performed. No deployment, provider action, commit or push.

## 2026-10-22 Portal-link configuration and refreshed DevOps archive

- Centralized customer portal routes in `lib/portal-links.ts`. The Home and About signup CTAs and the shared header login/signup CTAs now import from that module. Public portal inspection verified `https://online.zebrawallet.org/signup` and the root login route (redirects to `/login/index/`). The account-recovery route is not exposed on the login page, so its config value remains `null` until the portal owner supplies a verified URL.
- Added `DEVOPS-HANDOFF.md` with Node and Cloudflare setup, runtime configuration, centralized-link location and current statistics API status. Changed the shared production build script to `next build --webpack` after the default Turbopack worker repeatedly exited on this Windows host; the Webpack production build passed.
- Refreshed `C:\Users\JclinchSunny\Documents\PROJECTS\Work\Zebrawallet\zebrawallet-web-2.0-devops-source.zip`. ZIP integrity, required source/config files, full entry reads, exclusions and both centralized configurations passed validation. 101 entries; SHA-256 `443FACD0EDDD392E91135ACF11972475EC5B7A28E00C202090E401A20297031E`.
- Verification: `vitest run` 56/56; `tsc --noEmit` passed; ESLint passed; `next build --webpack` passed and rendered all 12 routes. OpenNext Cloudflare build compiled with Webpack, passed TypeScript and static route generation, then stopped progressing at Next trace collection before producing `.open-next/worker.js`; no Wrangler dry-run was run because there was no Worker bundle. No deployment, commit or push. Statistics upstream remains unavailable per the earlier verified 404.

## 2026-10-23 Homepage hero service rotation

- Replaced the static service line beneath “Transact with ZebraWallet” with a continuous six-item word-swap: Bill payment, Mobile Top-Up, Disbursement, Collections, Fund Deposit and Fund Transfer. Kept the feature-phone/no-mobile-data proposition and the requested order. The visual track is hidden from assistive technology; a single static sentence exposes all six services.
- The swap uses the existing hero-motion state and CSS only. It remains static until the feature-phone hero is ready and visible, and honors both system and site reduced-motion settings. No dependency or user-facing pause control was added.
- Verification: full tests 57/57, strict TypeScript, ESLint and production Next.js Webpack build passed. In-app production preview inspected at 391px and 1432px CSS widths; screenshots showed a readable active service label and the existing phone/CTA composition, and measured document width did not exceed the viewport. Reduced-motion selector coverage is included in the content test. No deployment, ZIP refresh, commit or push.

## Cloudflare deployment - 2026-10-23

- Published Cloudflare Worker `zebrawallet-web` to `https://zebra.jclinchtech.com`; version **faba1aee-c829-4c93-823b-a2ca39e8f4cc**.
- `yarn cf:build` passed through OpenNext/Next.js Webpack, TypeScript validation and static generation of all 12 routes. `wrangler deploy --dry-run` passed with 101 assets, total 3575.10 KiB (1038.25 KiB gzip), the existing Assets binding and only the configured `SITE_ORIGIN`, `STATISTICS_API_BASE_URL`, and `TRUST_PROXY_IP=false` variables. Publish completed with the existing domain; no bindings, DNS, plan or credential scope were changed.
- Public HTTPS smoke checks returned 200 for `/`, `/about-us/`, `/contact-us/`, `/privacy-policy/`, `/terms-of-service/`, `/account-deletion/`, `/statistics/`, `/sitemap.xml`, and `/robots.txt`. Live homepage HTML includes all six requested word-swap labels; the in-app browser confirmed the rendered hero. At a 390px mobile viewport the page width was 380px with no horizontal overflow and the phone image loaded.
- The live Statistics page reports all four summaries and chart histories unavailable; no demo/simulated labels or `₦0` fallback is shown. No live data was received or claimed.
- No Git commit/push or ZIP refresh. Direct Cloudflare publication does not synchronize the GitHub source.

## Cloudflare publication - October 24, 2026

- Published the current site to `https://zebra.jclinchtech.com`; Worker version `23228257-1ef8-406d-9a0a-a75647205b32`.
- Next production build passed all 12 routes; OpenNext Cloudflare build completed; Wrangler dry-run passed with the configured custom domain and public bindings.
- The OpenNext deploy wrapper failed before upload due a Windows `workerd` access violation and stack overflow. A no-bundle deployment uploaded two static assets but Cloudflare rejected the Worker version for unresolved OpenNext modules. Direct Wrangler normal bundling then passed dry-run and deployed successfully.
- Read-only HTTPS checks returned HTTP 200 for all seven public pages, `sitemap.xml` and `robots.txt`. The Statistics heading was verified; live data availability was not inferred from page status.
- No Git commit/push, archive refresh, DNS or credential change.

## Local development port fallback - October 24, 2026

- Updated eight Next.js project folders with explicitly pinned development ports to use `scripts/dev-port.mjs`, which selects the next available port and preserves host and Next.js flags. Other inspected Next.js scripts use the default-port retry path; Expo CLI exposes first-available selection.
- Verified ZebraWallet starts on 3101 when a separate local process occupies 3100. Typecheck, ESLint, production build and all 58 tests passed. Full details and project list are in the root `log.md` and [[Next Available Development Ports]].
