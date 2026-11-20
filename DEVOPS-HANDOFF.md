# ZebraWallet website: DevOps handoff

This guide covers the seven-page public website, its local runtime assets, legal content, tests, and deployment configuration. Keep production credentials in the deployment platform's secret manager. Do not place secrets in source control or a client-visible `NEXT_PUBLIC_` variable.

## Requirements and checks

- Node.js 20.9 or newer
- Yarn 1.22.22
- Install dependencies with `yarn install --frozen-lockfile`.
- Run `yarn test`, `yarn typecheck`, and `yarn lint` as separate checks.
- The app uses the root App Router (`app/`), not a `src/` directory.

## Node server

1. Copy `.env.example` to a private `.env.local` and set the production values described below.
2. Run `yarn build`, then `yarn start`.
3. The start script binds to `127.0.0.1:3100`. Put a TLS reverse proxy on the same host, proxy to that loopback address, and block direct public access to the Node process.
4. Set `SITE_ORIGIN` to the public HTTPS origin. Production forms also require trusted ingress and shared rate limiting as described below.

## Cloudflare Workers

1. Review the Worker name, custom domain, account and route in `wrangler.json` for the intended environment.
2. Configure public runtime variables from the checked-in configuration. Store SMTP, Mailchimp and Upstash credentials as encrypted Worker secrets; do not put them in `vars` or commit them.
3. Run `yarn cf:build`, then `yarn wrangler deploy --dry-run` and review the output.
4. Publish through the organization's approved release process. `yarn cf:deploy` publishes directly and must only be run by an authorized release operator.

## Runtime configuration

- `SITE_ORIGIN`: exact public HTTPS origin used for same-origin request checks.
- `STATISTICS_API_BASE_URL`: server-only HTTPS base for the documented statistics API; default is `https://web.zebrawallet.org/stats-api/`. Snapshot and stream paths are appended by the app. To change customer portal links, edit `lib/portal-links.ts` in one place.
- SMTP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`. Use a verified sender; submissions go to `info@zebrawallet.org`.
- Mailchimp: `MAILCHIMP_API_KEY`, `MAILCHIMP_SERVER_PREFIX`, `MAILCHIMP_AUDIENCE_ID`.
- Shared form rate limits: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and a private random `RATE_LIMIT_SALT`.
- `TRUST_PROXY_IP=true` is valid only when a trusted reverse proxy overwrites `X-Real-IP` and blocks direct-origin access. Otherwise keep it `false`.

The signup and login URLs are verified in `lib/portal-links.ts`. The portal currently exposes no verified account-recovery URL; the `accountRecovery` entry is intentionally unset until its owner supplies the canonical route.

## Statistics API status

The API team specified `https://web.zebrawallet.org` and the documented `/stats-api/snapshot` JSON and `/stats-api/stream` SSE paths. Read-only requests to the base, both paths, and trailing-slash variants returned HTTP 404 on 2026-10-22. No live payload is available yet. The website keeps statistics unavailable and never substitutes test fixtures. Ask the API owner to publish and verify the documented responses before expecting live figures.

Without the required SMTP, Mailchimp, Redis and trusted-ingress configuration, production forms fail closed and display contact alternatives. Provider credentials and live submissions remain separate launch configuration.

## Windows Cloudflare deploy note

If the OpenNext deploy wrapper crashes while starting local `workerd` after a successful build, validate the bundle with Wrangler dry-run, then use Wrangler's normal bundler directly with `OPEN_NEXT_DEPLOY=true` set for the `wrangler deploy` process. Do not use `--no-bundle`; OpenNext's worker imports additional modules that must be resolved during bundling. Verified with Wrangler 4.149.0 and OpenNext 1.20.10 on October 24, 2026; recheck after toolchain upgrades.
