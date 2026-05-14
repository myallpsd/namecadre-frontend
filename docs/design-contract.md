# Design Contract (Hostvibe / NameCadre)

This project uses a **CSS-variable-first token strategy** with semantic aliases for cross-page consistency.

## 1) Token Strategy
- Source of truth: `app/globals.css` Hostvibe vars (`--hv-*`).
- Semantic bridge vars: `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--card`, `--border`, `--primary`, `--primary-foreground`.
- Rule: New pages/components should consume semantic bridge vars or shared classes from `lib/design-contract.ts`.

## 2) Layout Contract
- Section vertical spacing: `py-20 md:py-28`
- Container width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Mobile-first breakpoints, stack first then expand.

## 3) Typography Contract
- Hero heading: `font-heading text-5xl md:text-6xl lg:text-7xl`
- Section heading: `font-heading text-3xl md:text-4xl`
- Subheading/body lead: `font-body text-lg md:text-xl text-[var(--muted-foreground)]`

## 4) Card Contract
- Base card: rounded corners + semantic border + semantic background + subtle shadow.
- Shared class source: `designContract.card` in `lib/design-contract.ts`.

## 5) Button Contract
- Primary: semantic primary bg/fg, visible focus ring.
- Ghost/secondary: semantic border + muted hover, visible focus ring.
- Shared class source: `designContract.buttonPrimary`, `designContract.buttonGhost`.

## 6) Enforcement Scope
- `/about`, `/contact`, `/email`, `/vps-server` should follow this contract.
- Refactors should preserve existing layout and visual parity while moving class usage toward shared contract constants.

