# ZebraWallet

<!-- impeccable:product-schema 1 -->

## Platform

web

## Requested Deliverable

Sunny selected the original Signal/01 composition and authorized a six-page working website. Build the selected desktop/mobile style in Next.js App Router, strict TypeScript and Yarn, with root-level app/, components/ and lib/ and no src/ directory. Preserve previous mockups and project documents.

## Product Purpose

Sunny clarified that ZebraWallet is a fintech/MFB in the banking industry, not a telecom company. Lead its public identity with financial services, money management, payments and agency banking. The supplied homepage presents money transfers, bill payments and airtime purchases; the official About page additionally describes deposits, withdrawals, disbursements and collections. The refreshed homepage summarizes six public service categories: bill payment, mobile top-up, disbursement, collections, fund deposit and fund transfer. The About page retains its named offering descriptions and provides the broader category overview. Regulatory licensing has not been independently verified and must not be invented in design copy.

## Users

Customers seeking everyday transactions through the built-in feature-phone app, plus merchants and prospective agents. Keep customer registration prominent and provide a distinct agent enquiry path.

## Product Mechanism

Sunny clarified the primary attraction: users transact through the built-in ZebraWallet app on a feature phone without mobile data or an expensive modern Android phone/iPhone. Demonstrate financial transactions on the feature phone prominently. Present the phone as the means of accessing banking, not as hardware being sold. Remove SIM-card/chip imagery and SIM-vendor visual cues. Do not conflate no mobile data with no mobile network or fully offline transactions. Network requirements remain unverified.

## Brand and Source

- Source: C:/Users/JclinchSunny/Downloads/Home-ZebraWallet-10-06-2026_09_56_AM.png.
- Recognizable identity: ZebraWallet name and black zebra symbol within a yellow tile.
- Existing content includes customer registration, customer sign-in, merchant/agent onboarding, About, Contact, Privacy Policy, Account Deletion and Terms of Service.
- User direction: more modern, beautiful, technology-oriented UI/UX.

## Evidence Boundaries

The screenshot is supplied visual evidence, not technical substantiation. Sunny confirmed the built-in feature-phone app and no-mobile-data proposition for the redesign. Do not turn 100% transaction security, six-second transfers, 0% power consumption, 99.9% uptime, universal-network compatibility, 774-LGA coverage, 256-bit encryption or no-network functionality into verified promises. Do not invent regulatory status, partners, prices, testimonials, customer counts or performance figures. Generated product imagery and UI examples are illustrative.

## Design Assumptions

Use the approved Signal/01 composition, charcoal/cream/yellow tokens, generous space and concise copy. The transparent phone overlaps into services. Below 768px, hero actions overlay the lower phone on an opaque readable surface. Replace every chip composition with the standalone yellow zebra. Use one uniform button system. Apply the visual system to Home, About, Contact and the three complete legal pages. Deployment remains separate.

## Confirmed Positioning Correction

The revised concepts must read as fintech/banking services made accessible through the built-in feature-phone app. The central story is money transfers and bill payments without mobile data, not SIM technology, feature-phone retail, a generic smartphone app or a conventional web dashboard. Show the feature phone and its banking interface together. Financial-interface examples are conceptual and must be visibly labelled as illustrative. Do not introduce debit/credit-card products, interest rates, lending, deposit insurance or regulatory endorsements without source evidence. Source of services: https://zebrawallet.org/about-us/ (consulted 2026-10-06). The feature-phone/built-in-app emphasis and no-mobile-data proposition come directly from Sunny's clarification.

## Approved Statistics Extension: 2026-10-15

Sunny approved a public `/statistics/` reporting page and a homepage preview after phone banking and before the agent invitation, within the existing Signal/01 world. The October 15 version used local fictional data and removed the sample badge and pause/refresh controls at Sunny's request. On October 21, the page and homepage were connected to the documented production site proxy at `https://zebrawallet.org`; the API is the only permitted display source. The sample JSON is now test-only. A fresh read-only check found `/stats-api/snapshot` returns the WordPress HTML page, so the local site truthfully reports unavailable statistics until the API contract is served. The same-origin SSE relay, validated normalization, retry behavior, WAT dates, exact integer-kobo conversion and sparse history rendering are implemented. This code update was deployed to zebra.jclinchtech.com on October 21 as Worker version `8df94831-c66b-4431-bcc9-ab051bae3286`. See `STATISTICS.md` for the wire contract and current source health. Existing `DESIGN.md`, tokens and sidecar are preserved.

### Statistics presentation cleanup: 2026-10-15

Sunny requested removal of the Demo data / Simulated updates badge and public Pause/Resume/Refresh buttons on both Home and Statistics. That October 15 version retained a small Sample figures / Updated timestamp and simulated updates; the October 21 live-API change supersedes that source and all sample-data disclosure. The page now shows live status and last-received time only when a valid API snapshot exists, with no synthetic fallback.
