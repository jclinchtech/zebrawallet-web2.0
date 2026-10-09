# Remaining launch tasks

All six agreed public pages are implemented. Local design, content, form logic and build verification are complete. The following tasks depend on production configuration, owner decisions or real devices.

- [ ] Configure SMTP credentials and a verified sender privately, with SPF/DKIM/DMARC for its domain. Contact messages go to info@zebrawallet.org and use the visitor as Reply-To.
- [ ] Configure the existing Mailchimp API key, server prefix and audience ID. Subscriptions request email confirmation; existing member status is preserved.
- [ ] Configure exact production SITE_ORIGIN, shared Upstash Redis REST credentials and private RATE_LIMIT_SALT.
- [ ] Verify that the hosting proxy overwrites X-Real-IP, removes visitor values and blocks direct-origin access before enabling TRUST_PROXY_IP. Unconfigured production requests fail closed.
- [ ] Complete owner-led legal review of the source inconsistencies in content/SOURCE-NOTES.md: domain wording, cookie descriptions, Lagos/Abuja addresses and the stated retention period. Current legal meaning and dates are preserved.
- [ ] Authorize specific live SMTP and Mailchimp tests, then verify actual mailbox receipt and confirmation email/subscription. Mocked provider acceptance does not establish real delivery.
- [ ] Check a real screen reader, genuine 200% browser zoom and target mobile browsers/devices, including live OS reduction and hidden-tab behavior. The automated suite and controlled browser simulations do not replace these checks or establish 60fps on slower hardware.
- [ ] Separately authorize deployment and domain/hosting changes. After deployment, check all six routes, portal handoffs, forms, security headers, image loading and mobile layout on the actual public origin.

No live provider messages/subscriptions, external account changes, deployment, Git initialization, commit or push were performed by the local implementation.
