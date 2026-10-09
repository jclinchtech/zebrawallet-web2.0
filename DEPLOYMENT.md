# Cloudflare deployment

The full Next.js application runs through OpenNext on Cloudflare Workers at https://zebra.jclinchtech.com. Root App Router, server-rendered Contact, both API handlers and all six public routes are retained.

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
