# Remaining launch tasks

All six agreed public pages are implemented. Local design, content, form logic and build verification are complete. The following tasks depend on production configuration, owner decisions or real devices.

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
- [ ] Publish the reviewed October 11 hero revision and repeat public runtime and responsive checks. Local verification is complete; no commit or push performed by Stark.

No live provider messages/subscriptions, credential changes, commit, push or deployment were performed for the October 11 revision. The separately authorized initial Cloudflare deployment is recorded above.
