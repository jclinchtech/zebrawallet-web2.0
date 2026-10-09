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

## Homepage motion

The phone floats continuously by 6px each way over six seconds; below 768px it moves 3px. The emblem adds 4px movement and 2 degrees over eight seconds, reduced to 2px and its fixed original angle on mobile. Additive translate/rotate preserve the original phone centering and emblem transform. Headline and CTAs remain stationary.

Faint grid lines and angular yellow payment paths stay behind the artwork. Paths use a 2px non-scaling stroke; travelling highlights are 10px and corner points 12px. Wallet, Transfer, Processed and Sent are decorative stages, with no live transaction claim. At 768 through 1023px a compact path to the right clears the phone screen and emblem. Mobile uses one path. Corner labels stay readable at phone edges.

Shared floating easing is cubic-bezier(.77,0,.175,1); travelling highlights are linear. CSS animates transforms and opacity, with a small event-driven controller and no animation dependencies. Motion starts after the phone loads, pauses offscreen or when the document is hidden, and resumes without resetting its phase.

The hero has no pause button or illustrative-view caption, per Sunny's revision. A discreet native Reduce motion checkbox in the shared footer provides a 44px labelled target and visible focus. Its browser-local boolean persists across visits and tabs; device reduced-motion settings always take priority. Storage failures retain a session preference, and unsupported browser APIs or no JavaScript produce a complete static hero. CSS enforces device reduction immediately, including during a session.
