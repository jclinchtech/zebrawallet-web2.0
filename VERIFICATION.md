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
