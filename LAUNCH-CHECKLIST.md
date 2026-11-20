# Remaining launch tasks

All seven current public pages are implemented. Local design, content, form logic and build verification are complete. The following tasks depend on production configuration, owner decisions or real devices.

- [ ] Configure SMTP credentials and a verified sender privately, with SPF/DKIM/DMARC for its domain. Contact messages go to info@zebrawallet.org and use the visitor as Reply-To.
- [ ] Configure the existing Mailchimp API key, server prefix and audience ID. Subscriptions request email confirmation; existing member status is preserved.
- [ ] Configure exact production SITE_ORIGIN, shared Upstash Redis REST credentials and private RATE_LIMIT_SALT.
- [ ] Review and implement the Cloudflare-specific ingress/rate-control boundary before enabling forms. Keep TRUST_PROXY_IP=false; do not enable the existing X-Real-IP proxy contract without verifying Workers header semantics. Unconfigured requests fail closed.
- [ ] Complete owner-led legal review of the source inconsistencies in content/SOURCE-NOTES.md: domain wording, cookie descriptions, Lagos/Abuja addresses and the stated retention period. Current legal meaning and dates are preserved.
- [ ] Authorize specific live SMTP and Mailchimp tests, then verify actual mailbox receipt and confirmation email/subscription. Mocked provider acceptance does not establish real delivery.
- [ ] Check a real screen reader, genuine 200% browser zoom and target mobile browsers/devices, including live OS reduction and hidden-tab behavior. The automated suite and controlled browser simulations do not replace these checks or establish 60fps on slower hardware.
- [x] Owner authorized Cloudflare hosting at zebra.jclinchtech.com on October9. OpenNext build and deployment dry-run passed.
- [x] Sunny approved Cloudflare's default deployment token and the initial deployment completed on October 9.
- [x] Initial exact HTTPS origin, all six public routes/agent Contact, canonicals, security headers, assets and styled 404 verified by public HTTP evidence on October 9. Provider forms remain unavailable.
- [x] Published the October 11 hero and October 15 statistics revisions with owner authorization on October15, including the subsequent hero spacing correction; public route/runtime and desktop/mobile checks passed. No commit or push performed by Stark.

No live provider messages or subscriptions were sent, and no credentials, Git commit or push were changed for the October 11 revision. The October 21 site release is recorded below.

## Public statistics follow-up - October 21

- [x] Seventh public page and homepage statistics section implemented with accessible charts and a shared live-data model.
- [x] API contract supplied and implemented on October 21: fixed site-proxy origin, snapshot SSR seed, same-origin SSE relay, strict validation, exact money/date conversion and no mock fallback. See STATISTICS.md.
- [ ] API activation: `https://zebrawallet.org/stats-api/snapshot` currently returns HTTP 200 WordPress HTML instead of documented JSON. Ask the API owner to expose the supplied snapshot and SSE contract on the documented site-proxy paths; then verify live snapshots and stream updates without changing the client source boundary.
- [x] Publish the reviewed October 21 working tree to the existing Cloudflare Worker after Sunny requested deployment; Worker version `8df94831-c66b-4431-bcc9-ab051bae3286` serves `zebra.jclinchtech.com`.
- [x] Sunny authorized publication of the reviewed local revisions on October15. All seven pages, statistics behavior, canonicals/assets/sitemap and desktop/mobile spacing verified on the Cloudflare origin. Source remains uncommitted and unpushed.
- [ ] Complete the remaining real-device, screen-reader and OS/browser accessibility checks listed above. Local screenshots and controller simulations do not establish these results.

## Cloudflare live-statistics release - October 21

- [x] Published the documented live-statistics integration to the existing `zebrawallet-web` Worker and `https://zebra.jclinchtech.com`; deployed version `8df94831-c66b-4431-bcc9-ab051bae3286`.
- [x] All seven public pages, sitemap and robots endpoints returned HTTP 200 after publication. Statistics HTML showed the unavailable state and contained no demo/simulated badge or zero placeholder; the same-origin stream endpoint returned generic HTTP 502 as expected while its upstream was invalid.
- [ ] API activation remains open: `https://zebrawallet.org/stats-api/snapshot` returned HTTP 200 WordPress HTML instead of documented JSON. Recheck after the API owner corrects the proxy and verify valid snapshot and SSE updates.
- Source changes remain uncommitted and unpushed; direct Worker publication does not synchronize Git. Form providers and real-device/accessibility follow-ups above remain open.
## Statistics API owner follow-up - 2026-10-22

- [ ] API activation: the owner clarified the upstream host as `https://web.zebrawallet.org`, but direct read-only requests to `/stats-api/`, `/snapshot`, `/stream`, and trailing-slash variants returned HTTP 404. Ask the owner to confirm the exact live paths and proxy routing, then verify JSON snapshot and SSE frames before publication.
