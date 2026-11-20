# Cloudflare deployment

The full Next.js application is prepared to run through OpenNext on Cloudflare Workers at https://zebra.jclinchtech.com. The initial October 9 deployment was published after Sunny approved Cloudflare's default deployment token. The October 11 hero and October 15 public statistics revisions were published with owner authorization on October 15. All seven public routes, root App Router, server-rendered Contact and both API handlers are retained. No commit or push was performed.

The October 21 live-statistics API integration was published to the existing Worker on October 21 as version 8df94831-c66b-4431-bcc9-ab051bae3286. The deployed page shows an honest unavailable state while the documented snapshot endpoint serves WordPress HTML instead of the API JSON. No sample figures are shown. Direct Wrangler publication does not synchronize Git; this working tree remains uncommitted and unpushed.

## Build and release

- `yarn test` and `yarn typecheck`
- Run separate `yarn lint` and `yarn build` gates.
- `yarn cf:build` rebuilds static metadata for the origin in `wrangler.json`, then prepares `.open-next`.
- `yarn cf:preview` runs the actual Workers runtime locally. Verify all pages, prepared images, agent links, API failure states and response headers here.
- `yarn wrangler deploy --dry-run` checks bundle size without publishing. Stay within the account's existing plan; do not purchase an upgrade automatically.
- `yarn cf:deploy` publishes the prepared build and exact custom domain. This is an external action requiring explicit owner authorization.

Workers.dev and version-preview URLs are disabled. Cloudflare manages DNS and HTTPS for the exact custom domain. No unrelated records, external portal, Git history or account plan is changed.

## Assets and caching

Prepared local variants are selected by an allowlisted image loader. Images do not depend on Cloudflare Images transformations or a paid binding. Build-time pages use read-only Workers Static Assets incremental caching; Contact and the API handlers keep their server runtime. No R2, D1 or Durable Object resources are required. Static responses receive their own security and immutable-build headers through `public/_headers`.

## Form activation boundary

The published configuration deliberately keeps `TRUST_PROXY_IP=false`, with SMTP, Mailchimp, Redis and rate-limit secrets absent. Contact and newsletter show honest unavailable states and direct contact alternatives. No real messages or subscriptions are sent during deployment verification.

Before enabling collection, configure verified sender/SMTP delivery, existing Mailchimp audience, shared limiter and private salt as server-side secrets. Review a Cloudflare-specific ingress adapter first: the current trusted `X-Real-IP` reverse-proxy contract is not established on Workers. Do not merely switch the trust flag on or accept visitor-provided IP headers. Verify SMTP socket/TLS compatibility in this runtime and authorize specific live provider tests separately.

## Verification

Deployment status, version identifiers, runtime checks and public desktop/mobile captures belong in `VERIFICATION.md` and the root `log.md`. Do not mark the site live until its exact HTTPS hostname serves the reviewed application.

## Current dashboard handoff - October 9

Existing GitHub connection: jclinchtech/zebrawallet-web2.0, main. Worker/project name: zebrawallet-web. Root: /. Build: yarn node scripts/build-cloudflare.mjs. Deploy: yarn wrangler deploy. Preview builds: disabled. These explicit commands work with the reviewed remote commit even before local cf aliases are committed.

The earlier token-scope hold was resolved by Sunny's explicit approval of Cloudflare's documented default deployment token. The approved initial deployment completed. October 9 public HTTP evidence confirms the exact HTTPS hostname, all six routes, canonicals, security headers, prepared images and styled 404. Contact showed its unavailable state; origin-less API probes were rejected with 403. No real form messages or subscriptions were sent. Credential permissions remain unchanged in this revision.

Windows workerd local preview crashed during preparation; the initial Linux Cloudflare build and public HTTPS checks subsequently succeeded. Fresh Cloudflare build/runtime checks are still required when the October 11 revision is published. Local Next verification is not proof that this revision is live.
## Owner-authorized publication and Statistics spacing - October 15

Published the verified working tree directly to existing Worker zebrawallet-web and https://zebra.jclinchtech.com. Initial version32c75fd8-fa94-4017-b52f-cb6c0e9ad37b included the hero, seventh Statistics page and badge/button removal. Sunny then requested more space below the Statistics hero. Corrected a desktop selector accidentally joined during badge CSS removal; final hero-to-metrics gap is96px desktop and56px below768px. Current version: **dd7d9be7-804c-44f1-ad0b-fb5b76143abf**.

Approved login used account/user/zone read and Workers scripts/routes write, with refreshable OS-keyring storage. No KV, R2, D1, billing write or unrelated resource scopes requested. The official Windows keyring helper installed through Wrangler; no project dependency changed. Localhost OAuth showed consent but did not establish a CLI session; the same approved device flow completed. No credential or login code belongs in project records.

OpenNext's Windows deploy wrapper reproduced ERR_RUNTIME_FAILURE in its local runtime. Build and dry-run succeeded; the prepared static-cache Worker was published with direct Wrangler deploy and OPEN_NEXT_DEPLOY=true. The spacing rebuild used the exact public SITE_ORIGIN for a separate yarn build gate, then the established yarn cf:build pipeline to produce the required standalone output. A skip-build packaging attempt could not reuse the normal build because its standalone manifest was absent. Existing routes/bindings and account plan retained. No Git commit/push, form transmission or backend connection.

All seven final public pages and canonicals, sampled assets, sitemap/Statistics entry and styled404 verified. In-app desktop/mobile measurements confirm the requested spacing and no overflow; screenshot evidence is in .impeccable/review/statistics-spacing-oct15. Source/API/device caveats and provider activation dependencies remain in STATISTICS.md and LAUNCH-CHECKLIST.md. Future Git-triggered builds use the remote repository; this direct deployment does not synchronize uncommitted local code to Git.

## Owner-requested live-statistics release - October 21

Published the current reviewed working tree to the existing `zebrawallet-web` Worker on Sunny's explicit “deploy” instruction. Wrangler version: **8df94831-c66b-4431-bcc9-ab051bae3286**. The custom domain remains `https://zebra.jclinchtech.com`; the configured Assets binding, `SITE_ORIGIN`, and `TRUST_PROXY_IP=false` were retained. `yarn cf:build` and `yarn wrangler deploy --dry-run` passed; direct `yarn wrangler deploy` completed successfully with `OPEN_NEXT_DEPLOY=true`. The prepared bundle was 4820.87 KiB (1313.58 KiB gzip), with no additional bindings. No DNS, account plan, credential scope, provider, Git commit or push was changed.

Post-deployment HTTPS checks returned 200 for `/`, all six other public pages including `/statistics/`, `/sitemap.xml`, and `/robots.txt`. Statistics HTML rendered the unavailable state without demo/sample labels or zero placeholders. `/api/statistics/stream` returned a generic 502 while the upstream is invalid. A fresh upstream request to `https://zebrawallet.org/stats-api/snapshot` returned HTTP 200 `text/html; charset=UTF-8`, confirming the API remains an external blocker. No real statistics were displayed. See `VERIFICATION.md` and `STATISTICS.md`.
## API owner host clarification - October 22

The API owner clarified `https://web.zebrawallet.org` as the upstream and requested server-side proxying. The application reads the server-only `STATISTICS_API_BASE_URL` variable (default: `https://web.zebrawallet.org/stats-api/`) for its snapshot and same-origin SSE relay. However, read-only GET requests to the API base, documented snapshot/stream paths, and trailing-slash variants returned HTTP 404 on October 22. Keep statistics in the unavailable state; do not assume the API is live until the owner confirms functioning routes and the payload contract is verified.

## Owner-requested publication - October 23, 2026

Published the current reviewed working tree to the existing `zebrawallet-web` Cloudflare Worker on Sunny's explicit “deploy” instruction. Worker version: **faba1aee-c829-4c93-823b-a2ca39e8f4cc** at `https://zebra.jclinchtech.com`. The current homepage includes the continuous six-service hero word swap and the recent centralized portal links/API-host configuration. Existing bindings and variables were retained; no new resources or credentials were added.

`yarn cf:build` completed and generated the Worker after building all 12 routes. Wrangler dry-run passed with 101 assets, 3575.10 KiB total (1038.25 KiB gzip). All seven public pages, `sitemap.xml`, and `robots.txt` returned HTTP 200. The homepage HTML contained all six labels; the live Statistics page remains unavailable without demo or zero-value fallback while the API is not returning data. No live figures are claimed.

No DNS or plan changes, provider tests, Git commit/push, or DevOps ZIP refresh. Direct Worker publishing does not synchronize the remote GitHub repository.

## Current release - October 24, 2026

The current website is published to the existing `zebrawallet-web` Worker at `https://zebra.jclinchtech.com`, version `23228257-1ef8-406d-9a0a-a75647205b32`. The production build and OpenNext Cloudflare build completed; Wrangler dry-run passed. All seven public pages, sitemap and robots returned HTTP 200. The live Statistics page remains unavailable until its documented upstream responds with valid data.

On this Windows host the OpenNext deploy wrapper crashed before upload while starting its local `workerd` runtime. The verified workaround was a normal bundled Wrangler deploy with `OPEN_NEXT_DEPLOY=true` after a successful OpenNext build and Wrangler dry-run. Do not use `--no-bundle`: Cloudflare rejected OpenNext's unresolved module imports. This workaround was tested with Wrangler 4.149.0 and OpenNext 1.20.10 and should be revalidated after upgrades.
