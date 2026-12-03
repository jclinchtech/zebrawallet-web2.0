# ZebraWallet website handoff

## 2026-12-01 - Inclusion goal and scheduled statistics

- Implemented the 2027 hero goal and a separate patterned homepage section with the team-provided statement. Retained the feature-phone/no-mobile-data hero copy.
- Added a scheduled Worker, shared KV snapshot reader, dated labels, delayed-refresh state, and retired the per-visitor upstream stream. The Worker configuration is an example; no KV namespace or schedule was provisioned and no website deployment or push occurred.
- Verification: 60 tests passed, typecheck passed, lint passed, Next build passed, design detector returned no findings, and Wrangler dry-run bundled the scheduler (its log write was denied). The browser rendered the requested text and unavailable state; desktop section and mobile screenshots could not be captured, so visual QA remains incomplete. The configured upstream snapshot GET returned HTTP 404 HTML on 2026-12-01.
- Next: obtain a working statistics JSON endpoint, bind one KV namespace to both Workers, verify scheduled refresh and retained snapshot behavior in a safe environment, complete desktop/mobile screenshot QA, then resolve GitHub access and push if still requested. Do not deploy the snapshot reader alone: without a populated binding it shows statistics unavailable.

## 2026-12-01 - Homepage hero revision and staging

- Reduced the access proposition to supporting text, promoted the rotating service names to the visual headline with a stable accessible heading, removed the hero inclusion statement, and moved the feature-phone message to the services description. The separate 2027 inclusion section remains.
- Tests: 60 passed; TypeScript, lint, production build and Cloudflare package/dry-run passed. The first build had a sandbox permission error; a separate copied build avoided Windows link issues. Desktop and mobile local previews were inspected; the staging homepage and statistics page returned HTTP 200 and staging content was checked in the browser.
- Published the existing staging Worker at https://zebra.jclinchtech.com, version 49433b38-72cc-4282-aae4-7d0476ebc426. Statistics currently display unavailable: the shared KV/scheduler have not been provisioned and the backend snapshot returned HTTP 404 on 1 December. No production push or production deployment was made. Sunny requested staging approval before a push to jclinchtech/zebrawallet-web2.0.
