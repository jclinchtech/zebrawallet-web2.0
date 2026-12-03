# ZebraWallet design system

The user-selected original Signal/01 board is the composition reference. The implemented site keeps the charcoal hero, cream service and banking sections, yellow accents, large two-line heading, overlapping feature phone, split merchant invitation and compact footer. Explicit user corrections replace chips with a standalone yellow zebra and foreground the built-in feature-phone banking app.

## Tokens

| Purpose | Value |
| --- | --- |
| Charcoal | #101711 |
| Cream | #f5f4ec |
| Yellow | #ffd13d |
| Text | #151b16 |
| Secondary text | #4e574e |
| Section spacing | 96px desktop, 56px mobile |
| Gutters | 24px mobile, fluid up to 64px desktop; 20px at 320px |
| Body | Manrope variable, 16px; self-hosted Latin font under 100KB |
| Reading width | Legal content 74ch maximum, 1.85 line height |

## Buttons

Use `components/button.tsx` for every button and action link. Primary is yellow with charcoal text; secondary is outlined; text actions use an understated yellow underline and optional arrow. Regular actions are at least 48px high, small actions 44px, with a shared 4px corner radius. Menus inherit the same component. Hover, pressed, focus, loading and disabled states use the shared CSS. Do not add one-off action styling.

On mobile below 768px, the hero actions sit in an opaque charcoal surface over the lower phone. Desktop actions remain beside the phone. The feature phone crosses the hero boundary; service padding reserves its overhang. At 768px the desktop composition remains active.

## Imagery and accessibility

The authentic website logo and existing leadership photographs are retained. Phone, merchant and inclusion imagery are illustrative, generated assets; they do not identify named customers or leaders. The hero screen shows banking actions rather than a fabricated account balance. The standalone yellow zebra replaces chip compositions.

All public content uses real HTML text, headings and controls. Decorative emblems have empty alt text; meaningful imagery has descriptive alt text. Navigation has a disclosure menu with Escape support and restored focus. Forms associate errors with their fields. Focus rings remain visible on both backgrounds. Reduced-motion preferences remove movement and continuous spinner rotation, while retaining loading text and restrained color/opacity feedback.

No decorative scroll choreography, regulatory badges, performance figures or fabricated testimonials are introduced. Full legal content is retained separately from concise marketing copy.

## Ownership

Shared tokens and responsive styles: `app/globals.css`. Shared navigation/footer: `components/header.tsx`, `components/footer.tsx`. Uniform actions: `components/button.tsx`. Source legal content: `content/legal.json`. Provenance: `content/asset-sources.json`, `content/asset-generation-records.json` and `ASSETS.md`.

## Public service overview

`lib/services.ts` is the shared source for the six public categories shown in the hero's accessible description and the homepage service overview. The homepage uses a restrained divider-led grid: three columns on wide screens, two on tablet and mobile. The About page names the same categories in its service introduction while retaining the existing branded offerings and explanations. Contact, statistics and legal pages keep their focused tasks and do not repeat the marketing service list.

## Homepage motion

The phone floats continuously by 6px each way over six seconds; below 768px it moves 3px. The emblem adds 4px movement and 2 degrees over eight seconds, reduced to 2px and its fixed original angle on mobile. Additive translate/rotate preserve the original phone centering and emblem transform. Headline and CTAs remain stationary.

Faint grid lines and four angular yellow payment paths stay behind the artwork. Paths use a 4px non-scaling stroke; travelling highlights and corner points are 14px. Wallet funds flow into the handset, then Send money, Pay bills and Airtime flow out. These are decorative banking cues, with no live transaction claim. Static labels use an independent foreground layer; translating track containers are clipped inside their background layer to prevent document overflow. Mobile paths flank the phone, with transfer above its banking screen and Airtime above the opaque CTA. Tablet positioning preserves the phone overhang and clear services.

Shared floating easing is cubic-bezier(.77,0,.175,1); travelling highlights are linear. CSS animates transforms and opacity, with a small event-driven controller and no animation dependencies. Motion starts after the phone loads, pauses offscreen or when the document is hidden, and resumes without resetting its phase.

The six-service text beneath “Transact with ZebraWallet” is the hero's primary visual display, set in Manrope yellow at 48–80px on desktop and 32–44px on mobile. The semantic proposition remains the page H1 at 42–66px on desktop and 30–40px on mobile; its tagline is 15–18px desktop and 15px mobile, while the supporting description is 14px. A clipped vertical slide-and-fade transition changes labels on the existing 17.1-second loop. The swap stays tied to hero readiness and visibility; system and site reduced-motion settings display the first label statically. Its accessible description continues to expose all six services without repeated announcements. CTA label sizing and touch targets are unchanged.

The hero has no pause button or illustrative-view caption, per Sunny's revision. A discreet native Reduce motion checkbox in the shared footer provides a 44px labelled target and visible focus. Its browser-local boolean persists across visits and tabs; device reduced-motion settings always take priority. Storage failures retain a session preference, and unsupported browser APIs or no JavaScript produce a complete static hero. CSS enforces device reduction immediately, including during a session.

## Owner-confirmed hero revision: 2026-10-11

Headline: No Internet, no airtime, no USSD. No problem. Supporting line: Transact with ZebraWallet. Brief description names the built-in feature-phone app and the three existing banking services. This owner-confirmed proposition does not add a no-network or universal-offline promise.

Hero headline is cream, with yellow No problem. Responsive line wrapping replaces the previous forced nowrap. The longer headline receives a 620px desktop hero and 900-960px mobile composition with short copy and generous separation. Buttons retain the shared component and fixed opaque mobile surface. Tablet artwork is lowered to preserve visible overhang. Phone/emblem floating tokens, readiness/visibility/preference controller and root App Router are retained. No new dependency.

## Hero hierarchy update - 2026-12-01

The service-name swap is the visual headline with a stable accessible heading; the no-internet proposition is supporting text. The feature-phone description sits in the services introduction. The 2027 inclusion goal remains in its own section.
