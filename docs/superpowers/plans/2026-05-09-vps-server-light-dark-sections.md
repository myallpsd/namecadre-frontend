# VPS Server Light/Dark Sections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every `/vps-server` landing page section render correctly in both light mode and dark mode.

**Architecture:** Keep the existing component-wise structure in `components/vps-server/sections.tsx` and avoid changing page order or shared `Header`, `Footer`, and `PricingSection` behavior. Convert every non-pricing section to a light-first theme using Hostvibe CSS variables, with `dark:` variants for dark mode. Verify with static checks and a production build.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, `motion/react`, Hostvibe CSS variables, shared Hostvibe pricing component.

---

## File Structure

- Modify: `components/vps-server/sections.tsx`
  - Owns all `/vps-server` section components listed by the user.
  - Update hardcoded dark-only classes and incomplete theme classes.
  - Keep `AIImage`, `Reveal`, `Counter`, animation variants, and component exports intact.

- Read-only verification: `app/vps-server/page.tsx`
  - Confirm all requested components are still rendered in order.
  - No structural change expected unless a missing section import/export is found.

- No changes: `components/Header.tsx`, `components/Footer.tsx`, `components/hostvibe/pricing/pricing-section.tsx`
  - User explicitly wants shared components preserved.
  - Pricing section can remain dual-mode through the shared component.

---

### Task 1: Audit All VPS Section Theme Classes

**Files:**
- Read: `components/vps-server/sections.tsx`
- Read: `app/vps-server/page.tsx`

- [ ] **Step 1: List every rendered section**

Run:
```bash
sed -n '1,80p' app/vps-server/page.tsx
```

Expected: Output includes these components in order:
```tsx
<VpsHero />
<VpsStatsBar />
<VpsPlanTypes />
<VpsPerformance />
<VpsControl />
<VpsPricing />
<VpsNetwork />
<VpsSecurity />
<VpsUseCases />
<VpsTestimonials />
<VpsDeployTimeline />
<VpsResourceCalculator />
<VpsOsTemplates />
<VpsMonitoring />
<VpsAddOns />
<VpsBlogTeaser />
<VpsFinalCTA />
```

- [ ] **Step 2: Search for hardcoded dark-only utilities**

Run:
```bash
rg -n "bg-slate-950|bg-slate-900|text-white|text-slate-300|text-slate-400|border-white|bg-white/\[0\.04\]|bg-white/10" components/vps-server/sections.tsx
```

Expected: Matches are manually classified into these categories:
```text
Allowed when paired with light defaults: dark:bg-*, dark:text-*, dark:border-*
Allowed permanent CTA/button color: bg-[var(--hv-brand)] text-white, bg-orange-500 text-white
Needs fix: section/panel/card wrappers with bg-slate-950, bg-slate-900, text-white, border-white/10, bg-white/10 without a light default
```

- [ ] **Step 3: Search for section wrappers missing light/dark pairing**

Run:
```bash
rg -n "return <section" components/vps-server/sections.tsx
```

Expected: For every section except `VpsPricing`, the wrapper uses one of these patterns:
```tsx
className="py-24"
className="bg-[var(--hv-brand-soft)] py-24 dark:bg-slate-900"
className="bg-white/80 ... dark:bg-slate-950"
className="relative ... text-[var(--hv-landing-heading)] dark:text-white"
```

---

### Task 2: Introduce Reusable Light/Dark Class Constants

**Files:**
- Modify: `components/vps-server/sections.tsx`

- [ ] **Step 1: Add explicit theme utility constants below `card`**

Replace the existing `card` block area with:
```tsx
const shell = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const card = "rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-6 shadow-[0_18px_48px_rgba(2,6,23,0.10)] transition dark:border-slate-800 dark:bg-slate-900/80";
const sectionSoft = "bg-[var(--hv-brand-soft)] dark:bg-slate-900";
const panel = "rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] shadow-[0_18px_48px_rgba(2,6,23,0.10)] dark:border-slate-800 dark:bg-slate-950";
const headingText = "text-[var(--hv-landing-heading)] dark:text-white";
const mutedText = "text-[var(--hv-landing-muted)] dark:text-slate-300";
```

- [ ] **Step 2: Run TypeScript syntax check through build later, not now**

No command yet. This task only adds constants and should not alter behavior until usages are migrated.

---

### Task 3: Fix Section Wrappers For Light/Dark Mode

**Files:**
- Modify: `components/vps-server/sections.tsx`

- [ ] **Step 1: Update soft-background sections to use the shared constant**

Replace these section wrapper strings:
```tsx
<section className="bg-[var(--hv-brand-soft)] py-24 dark:bg-slate-900">
```

With:
```tsx
<section className={`${sectionSoft} py-24`}>
```

Apply this to:
```text
VpsPerformance
VpsNetwork
VpsUseCases
VpsDeployTimeline
VpsOsTemplates
VpsAddOns
```

- [ ] **Step 2: Keep plain sections light by default**

Confirm these sections remain plain light-background sections with dark inherited from the page root:
```tsx
<section className="py-24">
```

Applies to:
```text
VpsPlanTypes
VpsControl
VpsSecurity
VpsTestimonials
VpsResourceCalculator
VpsBlogTeaser
```

- [ ] **Step 3: Update `VpsStatsBar` wrapper**

Replace:
```tsx
<section className="bg-slate-950 px-4 py-12 text-white">
```

With:
```tsx
<section className="bg-white/80 px-4 py-12 text-[var(--hv-landing-heading)] dark:bg-slate-950 dark:text-white">
```

Expected: Stats section is white/light in light mode and dark in dark mode.

- [ ] **Step 4: Update `VpsFinalCTA` wrapper**

Replace:
```tsx
<section className="relative overflow-hidden px-4 py-28 text-white sm:px-6 lg:px-8">
```

With:
```tsx
<section className="relative overflow-hidden px-4 py-28 text-[var(--hv-landing-heading)] dark:text-white sm:px-6 lg:px-8">
```

Expected: Final CTA text is readable in both modes.

---

### Task 4: Fix Dark-Only Panels Inside Sections

**Files:**
- Modify: `components/vps-server/sections.tsx`

- [ ] **Step 1: Fix `VpsStatsBar` stat cards**

Replace each stat card class:
```tsx
className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center"
```

With:
```tsx
className="rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-6 text-center shadow-[0_18px_48px_rgba(2,6,23,0.08)] dark:border-white/10 dark:bg-white/[0.04]"
```

Replace stat number text:
```tsx
className="font-heading text-4xl font-black text-sky-300"
```

With:
```tsx
className="font-heading text-4xl font-black text-[var(--hv-brand)] dark:text-sky-300"
```

Replace stat label text:
```tsx
className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-slate-400"
```

With:
```tsx
className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-[var(--hv-landing-muted)] dark:text-slate-400"
```

- [ ] **Step 2: Fix `VpsNetwork` map panel**

Replace:
```tsx
className="relative overflow-hidden rounded-3xl border border-[var(--hv-landing-border)] bg-slate-950 p-6"
```

With:
```tsx
className="relative overflow-hidden rounded-3xl border border-[var(--hv-landing-border)] bg-white/85 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.08)] dark:bg-slate-950"
```

- [ ] **Step 3: Fix `VpsMonitoring` dashboard wrapper**

Replace:
```tsx
className={`${card} bg-slate-950 text-white`}
```

With:
```tsx
className={`${card} text-[var(--hv-landing-heading)] dark:bg-slate-950 dark:text-white`}
```

- [ ] **Step 4: Fix `VpsMonitoring` metric cards**

Replace:
```tsx
className="rounded-2xl bg-white/10 p-4"
```

With:
```tsx
className="rounded-2xl bg-sky-500/10 p-4 dark:bg-white/10"
```

Replace:
```tsx
className="text-sm text-slate-400"
```

With:
```tsx
className="text-sm text-[var(--hv-landing-muted)] dark:text-slate-400"
```

- [ ] **Step 5: Fix `VpsMonitoring` chart baseline**

Replace:
```tsx
<path d="M0 110 H400" stroke="rgba(255,255,255,0.15)" />
```

With:
```tsx
<path d="M0 110 H400" className="stroke-slate-300 dark:stroke-white/15" />
```

---

### Task 5: Fix Final CTA Light Mode Overlay And Buttons

**Files:**
- Modify: `components/vps-server/sections.tsx`

- [ ] **Step 1: Make final CTA overlay light-aware**

Replace:
```tsx
<div className="absolute inset-0 bg-slate-950/78" />
```

With:
```tsx
<div className="absolute inset-0 bg-white/82 dark:bg-slate-950/78" />
```

- [ ] **Step 2: Make final CTA icon and paragraph light-aware**

Replace:
```tsx
<LockKeyhole className="mx-auto mb-5 h-10 w-10 text-orange-300" />
```

With:
```tsx
<LockKeyhole className="mx-auto mb-5 h-10 w-10 text-orange-500 dark:text-orange-300" />
```

Replace:
```tsx
className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-sky-100"
```

With:
```tsx
className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-sky-700 dark:text-sky-100"
```

- [ ] **Step 3: Make final CTA secondary button light-aware**

Replace:
```tsx
className="rounded-2xl border border-white/40 px-7 py-4 font-bold text-white"
```

With:
```tsx
className="rounded-2xl border border-[var(--hv-landing-border)] bg-white/70 px-7 py-4 font-bold text-[var(--hv-landing-heading)] dark:border-white/40 dark:bg-transparent dark:text-white"
```

- [ ] **Step 4: Make final CTA microcopy light-aware**

Replace:
```tsx
className="mt-5 text-sm font-bold text-sky-200"
```

With:
```tsx
className="mt-5 text-sm font-bold text-sky-700 dark:text-sky-200"
```

---

### Task 6: Normalize Text Utilities Across All Listed Components

**Files:**
- Modify: `components/vps-server/sections.tsx`

- [ ] **Step 1: Replace repeated heading classes where safe**

For each repeated heading class:
```tsx
text-[var(--hv-landing-heading)] dark:text-white
```

Keep as-is or replace with:
```tsx
${headingText}
```

Do not alter button text classes such as:
```tsx
text-white
```

Expected: Headings in all listed sections remain dark text in light mode and white in dark mode.

- [ ] **Step 2: Replace repeated muted body classes where safe**

For each repeated body class:
```tsx
text-[var(--hv-landing-muted)] dark:text-slate-300
```

Keep as-is or replace with:
```tsx
${mutedText}
```

Do not alter intentionally colored labels such as:
```tsx
text-orange-500
text-sky-600 dark:text-sky-300
```

Expected: Descriptions in all listed sections are readable in both themes.

---

### Task 7: Verify No Dark-Only Non-Button Classes Remain

**Files:**
- Verify: `components/vps-server/sections.tsx`

- [ ] **Step 1: Re-run hardcoded dark search**

Run:
```bash
rg -n "className=\"[^\"]*(bg-slate-950|bg-slate-900|text-white|text-slate-300|text-slate-400|border-white|bg-white/10|bg-white/\[0\.04\])" components/vps-server/sections.tsx
```

Expected: Remaining matches are only one of:
```text
Hero dual-mode dark variants
Pricing intro text dark variants
Button or badge text-white on colored backgrounds
Classes prefixed by dark:
Final CTA dark variants paired with light defaults
```

- [ ] **Step 2: Manually inspect all requested component function bodies**

Run:
```bash
sed -n '45,140p' components/vps-server/sections.tsx
```

Expected: Every component in the user list has light defaults and dark variants where needed.

---

### Task 8: Build Verification

**Files:**
- Verify: project build output

- [ ] **Step 1: Run production build**

Run:
```bash
npm run build
```

Expected output includes:
```text
✓ Compiled successfully
Finished TypeScript
○ /vps-server
```

- [ ] **Step 2: If build fails, fix only the reported VPS-related error**

If the error references `components/vps-server/sections.tsx`, edit that exact line. If the error references unrelated dirty files, stop and report the unrelated blocker instead of changing files outside this task.

---

### Task 9: Browser/Route Verification

**Files:**
- Verify: `/vps-server` route

- [ ] **Step 1: Start dev server if not already running**

Run:
```bash
npm run dev
```

Expected: Next dev server starts and prints a local URL such as:
```text
Local: http://localhost:3000
```

- [ ] **Step 2: Check route responds**

Run:
```bash
curl -I http://localhost:3000/vps-server
```

Expected:
```text
HTTP/1.1 200 OK
```

- [ ] **Step 3: Visual check in browser if browser tooling is available**

Check these sections in light mode:
```text
VpsStatsBar
VpsPlanTypes
VpsPerformance
VpsControl
VpsNetwork
VpsSecurity
VpsUseCases
VpsTestimonials
VpsDeployTimeline
VpsResourceCalculator
VpsOsTemplates
VpsMonitoring
VpsAddOns
VpsBlogTeaser
VpsFinalCTA
```

Expected: No section appears as a dark-only block in light mode. All text has adequate contrast. Hero and pricing still support both modes.

---

## Self-Review

**Spec coverage:** This plan covers all 17 listed `/vps-server` components, keeps `Header`, `Footer`, and `PricingSection` untouched, and focuses only on light/dark visual correctness.

**Placeholder scan:** No placeholders are present. Every code change has exact replacement snippets.

**Type consistency:** No new runtime types are introduced. Existing component names, props, exports, and imports remain unchanged.
