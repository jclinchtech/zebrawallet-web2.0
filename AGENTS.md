# ZebraWallet implementation rules

Read the Stark vault before project work: VAULT-INDEX, Active Priorities, relevant daily/project note, then Dev Notes Index and the directly applicable Assistant Context guides. For this project that includes Assistant Working Rules, Project Specific Do Not Assume Rules, Software Engineering Methodology, UI UX and Design Methodology, QA Testing and Release Methodology, Email SMTP Methodology and the Ben/Veronica briefs. Inspect relevant UI Design Skills before choosing implementation methods.

- Root-level Next.js App Router: `app/`, `components/`, `lib/`. Never create `src/`.
- Strict TypeScript, Yarn, server components first, React Hook Form and Zod for forms, Tailwind for the styling foundation; use shared design tokens and one button component.
- User-selected Signal/01 composition is visual authority, with the user's feature-phone and standalone yellow emblem corrections.
- No telecom positioning, SIM/chip artwork, unsupported banking claims or fabricated people/proof.
- Preserve complete source legal text. Record source inconsistencies separately.
- Integrations fail closed without credentials. No live messages/subscriptions, deployment, commit or push without specific authorization.
- Run focused/full tests and typecheck, then separate Yarn lint/build gates and desktop/mobile screenshot review before delivery.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` - verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
