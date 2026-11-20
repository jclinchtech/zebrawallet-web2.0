# ZebraWallet website 2.0

Seven-page public website implementing the approved Signal/01 composition with feature-phone banking, root-level Next.js App Router, strict TypeScript and Yarn. Original mockups and project records are preserved.

## Local preview

Yarn 1.22.22 is pinned in package.json. Install with `yarn install --frozen-lockfile`. Use `yarn dev` for development, or `yarn build` followed by `yarn start` for the production preview. Development starts at `http://127.0.0.1:3100` and automatically selects the next available port if that one is occupied. The production preview remains bound to `http://127.0.0.1:3100`.

Run `yarn test`, `yarn typecheck`, `yarn lint` and `yarn build` as distinct verification gates. Windows restricted execution may need native-compiler access outside its sandbox. This does not require exposing the preview to the network.

The application uses root `app/`, `components/` and `lib/`. Do not introduce `src/`. See `AGENTS.md`, `DESIGN.md`, `PRODUCT.md`, `ASSETS.md` and `VERIFICATION.md` for conventions and evidence.

## Delivery configuration

Copy `.env.example` to `.env.local` and fill values privately. All provider credentials remain server-side. No database or customer authentication is added; customer actions continue to the existing ZebraWallet portal.

Customer portal destinations are centralized in `lib/portal-links.ts`. Change the signup and login URLs there. The portal currently exposes no verified account-recovery link, so `accountRecovery` remains unset until the API/portal team provides its canonical destination.

Contact requires SMTP host, port 465 or 587, user, password and a verified plain-email `SMTP_FROM`. The recipient is fixed to `info@zebrawallet.org`; the visitor is Reply-To. Port 587 requires STARTTLS and certificates are validated. Configure the sender domain's SPF/DKIM/DMARC with the provider before launch. Provider acceptance means accepted for delivery, not inbox receipt.

Newsletter requires the existing Mailchimp API key, server prefix and audience ID. New members request `status_if_new: pending`; existing member status is never silently changed. A new subscription begins after email confirmation. Existing unsubscribed/cleaned addresses are not reactivated by this form.

Production additionally requires:

- `SITE_ORIGIN` set to the exact public origin.
- Shared Upstash Redis REST URL/token and a private random `RATE_LIMIT_SALT`.
- A trusted reverse proxy that overwrites `X-Real-IP`, removes visitor-supplied values and prevents direct-origin access. Set `TRUST_PROXY_IP=true` only after verifying that boundary.

Without these settings, production submissions fail closed and the UI displays an honest unavailable state with direct contact alternatives. Development uses a bounded local limiter. Requests enforce same-origin submission, bounded JSON, validation, a honeypot, minimum form time and email/network limits. Ambiguous provider/network outcomes stay locked against immediate retries; there is no claim of exactly-once external delivery.

Live SMTP tests and newsletter subscriptions require specific authorization. None are sent by installation, build, tests or local preview. Deployment, domain changes, commits and pushes remain separate actions.

## Dependency compatibility

Next 16.3.8 and React 19.3.0 were installed from the primary npm registry on 2026-10-06. TypeScript is pinned to 5.9.3 and ESLint to major 9 because the installed Next lint plugins' declared compatibility does not cover TypeScript 7 / ESLint 10. Yarn's lockfile records the tested dependency set.

## Public routes

Home, About, Contact, Privacy policy, Terms of service, Account deletion and Statistics use the shared visual system. Services and How it works link to homepage anchors. Agent enquiries use `/contact-us/?enquiry=agent`. Newsletter is on Contact. The footer links every public page. Metadata, canonicals, sitemap, robots, favicon variants and a styled 404 are included.

## Motion review and launch

The homepage runs gentle CSS loops while visible, with reduced-motion settings available in the footer. See DESIGN.md for responsive motion tokens and VERIFICATION.md for inspected endpoints and runtime evidence.

With the local preview running, `node scripts/review-hero-motion.mjs` serves a loopback-only review page at port 3102. Its controls seek phone/emblem endpoints or simulate reduced/hidden/static states. It uses the preview's actual HTML/CSS and controller, with hydration removed. Footer preference integration must be tested on port 3100, not this review clone. Review controls are outside the website after its footer and are never shipped as a public route.

See LAUNCH-CHECKLIST.md for the remaining provider configuration, owner review, device/accessibility checks and separate deployment steps. All seven public page implementations are present; provider delivery is unavailable until configured.

## Cloudflare hosting

See DEPLOYMENT.md for the verified OpenNext build and exact custom-domain configuration. Current release: https://zebra.jclinchtech.com, Worker version `23228257-1ef8-406d-9a0a-a75647205b32`, published October 24, 2026. The homepage contains the shared service overview and enlarged rotating labels. Statistics remain unavailable until the documented upstream serves the required live payload. Provider forms remain unavailable until server-side credentials and services are configured. No Git commit or push was performed.

## Public statistics - October 15

The homepage summary links to `/statistics/`. Both use only the documented live API at `https://web.zebrawallet.org`; the supplied sample is test-only and there is no mock fallback. See [STATISTICS.md](STATISTICS.md) for field mapping, validation, sparse histories, SSE relay and failure handling. The local production preview is http://127.0.0.1:3100/statistics/.

Current verification details for the live-API implementation are recorded in `VERIFICATION.md`. The API team specified `https://web.zebrawallet.org`; recent read-only checks found the upstream unavailable. The page therefore shows unavailable values and never displays the sample fixture. No live statistics are claimed.
