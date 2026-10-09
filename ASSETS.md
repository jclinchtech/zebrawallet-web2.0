# Asset provenance

All shipped imagery is local. Next Image generates responsive delivery encodings; source masters and pre-encoded WebP variants are retained. Website text and controls are HTML, not screenshot UI.

| Asset | Provenance and use |
| --- | --- |
| logo-source.png / brand-icon.png | Authentic public ZebraWallet logo, downloaded from the source URL recorded in asset-sources.json; icon cropped from the source artwork |
| hero-phone.webp | Generated feature-phone product illustration, then transparent-background edit; master exec-722c9012-86e3-41c9-a82e-48a5d813057f.png, cutout exec-a37ea0ca-b93f-47b6-9e94-360c58657497.png; sample banking menu, no named customer |
| zebra-yellow.png | Generated standalone yellow interpretation of authentic zebra emblem, exec-a8794e7c-1751-4092-a0af-cfcf0f0c1d9b.png; no chip or backing tile |
| banking-detail.webp | Generated cream product-detail scene; final corrected master exec-8bb44ca4-5da2-4bc0-940a-69b8ea24bd67.png; supersedes initial tile version |
| merchant.webp | Generated illustrative Nigerian merchant, exec-eede5884-ca80-4f9a-90fa-3dd55fef7e82.png; no customer identity or testimonial claim |
| inclusion.webp | Generated illustrative Nigerian inclusion scene, exec-7dc4eeb6-2df8-4fdc-bf6d-9862cf154a06.png; not named leadership |
| Four named leader photographs | Existing About-page photographs; exact public URLs and name mappings in asset-sources.json; no generated leaders |
| Favicon / Apple icon | Variants of authentic cropped source emblem |
| social/zebrawallet-og.jpg | Composed from shared colors, real text and generated phone; 1200x630 |
| fonts/manrope-latin.woff2 | Self-hosted Manrope variable Latin font, Google Fonts; SIL OFL 1.1 retained in fonts/OFL.txt |

`content/asset-generation-records.json` retains the exact generation/edit tool inputs recovered from this task's own history. Earlier mockup tool inputs that reference a stored prompt are supplemented by their existing companion prompt files in `mockups/`. `scripts/prepare-assets.mjs` records responsive preparation; it is a one-time provenance utility and does not run in the application. `scripts/record-prompts.mjs` is the one-time task-history extraction utility.

Public website assets are reused for this owner's redesign. Generated hardware and people remain illustrative; replace with approved real product photography when available. No Adobe success is claimed: the earlier Adobe calls failed and the built-in image tool produced these illustrations.
