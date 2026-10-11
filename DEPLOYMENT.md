# Cloudflare deployment

The full Next.js application is prepared to run through OpenNext on Cloudflare Workers at https://zebra.jclinchtech.com. The initial October 9 deployment was published after Sunny approved Cloudflare's default deployment token. The October 11 hero revision is verified locally and has not been committed, pushed or published. Root App Router, server-rendered Contact, both API handlers and all six public routes are retained.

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