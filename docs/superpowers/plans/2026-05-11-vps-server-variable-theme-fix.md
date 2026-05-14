# VPS Server Variable Theme Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make all `/vps-server` sections render correctly in both Hostvibe light mode and Hostvibe dark mode by removing Tailwind `dark:` dependency from VPS section styling.

**Architecture:** The Hostvibe header toggles theme through `body.hvx-theme-light` / `body.hvx-theme-dark` and global CSS variables, while Tailwind `dark:` utilities can follow system dark mode and cause dark sections inside light mode. The fix is to make `app/vps-server/page.tsx` and `components/vps-server/sections.tsx` light/dark through Hostvibe variables and route-scoped helper classes instead of `dark:` utilities. Keep all section components, order, animations, AI images, Header, Footer, and shared PricingSection intact.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, `motion/react`, Hostvibe CSS variables in `app/globals.css`.

---

## File Structure

- Modify: `app/vps-server/page.tsx`
  - Add a VPS route wrapper class to the `<main>` element.
  - Remove page-level `dark:` classes that can activate from system theme instead of Hostvibe theme.

- Modify: `components/vps-server/sections.tsx`
  - Replace all `dark:` Tailwind variants with Hostvibe variable-based classes.
  - Add explicit light/dark-ready utility constants for headings, muted text, cards, panels, buttons, and section backgrounds.
  - Preserve all component exports and section order.

- Modify: `app/globals.css`
  - Add route-scoped `.hvx-vps-server` CSS variables for light and dark themes.
  - Add dark-mode values under `body.hvx-theme-dark .hvx-vps-server` and light-mode values under `body.hvx-theme-light .hvx-vps-server`.
  - Do not affect `/web-hosting`, `/email`, homepage, or shared pricing outside the VPS wrapper.

- Read-only: `components/hostvibe/header/header.tsx`
  - Confirm the header toggles `body.hvx-theme-light` and `body.hvx-theme-dark`.

---

### Task 1: Verify Theme Mechanism And Current Rendered Sections

**Files:**
- Read: `components/hostvibe/header/header.tsx`
- Read: `app/vps-server/page.tsx`
- Read: `components/vps-server/sections.tsx`
- Read: `app/globals.css`

- [ ] **Step 1: Confirm Header theme classes**

Run:
```bash
rg -n "hvx-theme-light|hvx-theme-dark|data-theme|setTheme" components/hostvibe/header/header.tsx app/globals.css
```

Expected output includes:
```text
components/hostvibe/header/header.tsx: document.body.classList.toggle("hvx-theme-dark", theme === "dark")
components/hostvibe/header/header.tsx: document.body.classList.toggle("hvx-theme-light", theme === "light")
app/globals.css: body.hvx-theme-dark
```

If `hvx-theme-light` is not present in header output, inspect nearby header code and confirm whether light mode is represented by removing `hvx-theme-dark`. Do not modify header.

- [ ] **Step 2: Confirm all requested VPS sections render in order**

Run:
```bash
sed -n '1,90p' app/vps-server/page.tsx
```

Expected output contains this exact render sequence:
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

- [ ] **Step 3: Confirm current `dark:` usage in VPS sections**

Run:
```bash
rg -n "dark:" app/vps-server/page.tsx components/vps-server/sections.tsx
```

Expected before implementation: many matches exist. Expected after implementation: zero matches in these two files.

---

### Task 2: Add VPS Route Theme Variables

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1: Append route-scoped VPS variables near the existing Hostvibe landing/theme blocks**

Add this block after the existing `body.hvx-theme-light .hvx-web-hosting .hvx-pricing-section` block or near other route-scoped landing variables:

```css
.hvx-vps-server {
  --vps-page-bg: #f6f9ff;
  --vps-section-soft: #eaf0ff;
  --vps-section-soft-strong: #dfe7ff;
  --vps-card-bg: #ffffff;
  --vps-card-border: rgba(148, 163, 184, 0.3);
  --vps-heading: #0f172a;
  --vps-text: #334155;
  --vps-muted: #64748b;
  --vps-panel-bg: rgba(255, 255, 255, 0.86);
  --vps-panel-strong: #ffffff;
  --vps-inverted-bg: #ffffff;
  --vps-inverted-text: #0f172a;
  --vps-map-bg: rgba(255, 255, 255, 0.85);
  --vps-cta-overlay: rgba(255, 255, 255, 0.82);
}

body.hvx-theme-light .hvx-vps-server {
  --vps-page-bg: #f6f9ff;
  --vps-section-soft: #eaf0ff;
  --vps-section-soft-strong: #dfe7ff;
  --vps-card-bg: #ffffff;
  --vps-card-border: rgba(148, 163, 184, 0.3);
  --vps-heading: #0f172a;
  --vps-text: #334155;
  --vps-muted: #64748b;
  --vps-panel-bg: rgba(255, 255, 255, 0.86);
  --vps-panel-strong: #ffffff;
  --vps-inverted-bg: #ffffff;
  --vps-inverted-text: #0f172a;
  --vps-map-bg: rgba(255, 255, 255, 0.85);
  --vps-cta-overlay: rgba(255, 255, 255, 0.82);
}

body.hvx-theme-dark .hvx-vps-server {
  --vps-page-bg: #0b1120;
  --vps-section-soft: #0f172a;
  --vps-section-soft-strong: #111d35;
  --vps-card-bg: rgba(15, 23, 42, 0.86);
  --vps-card-border: rgba(92, 117, 173, 0.34);
  --vps-heading: #e2e8f0;
  --vps-text: #cbd5e1;
  --vps-muted: #94a3b8;
  --vps-panel-bg: rgba(15, 23, 42, 0.78);
  --vps-panel-strong: #020617;
  --vps-inverted-bg: #020617;
  --vps-inverted-text: #ffffff;
  --vps-map-bg: #020617;
  --vps-cta-overlay: rgba(2, 6, 23, 0.78);
}
```

- [ ] **Step 2: Verify CSS block exists once**

Run:
```bash
rg -n "hvx-vps-server|--vps-page-bg|--vps-cta-overlay" app/globals.css
```

Expected: exactly one base `.hvx-vps-server` block, one `body.hvx-theme-light .hvx-vps-server` block, and one `body.hvx-theme-dark .hvx-vps-server` block.

---

### Task 3: Update VPS Page Wrapper

**Files:**
- Modify: `app/vps-server/page.tsx`

- [ ] **Step 1: Replace the `<main>` className**

Replace:
```tsx
<main className="overflow-x-hidden bg-[var(--hv-landing-bg)] font-body text-[var(--hv-landing-text)] dark:bg-slate-950 dark:text-slate-200">
```

With:
```tsx
<main className="hvx-vps-server overflow-x-hidden bg-[var(--vps-page-bg)] font-body text-[var(--vps-text)]">
```

Expected: The route uses VPS scoped variables and no page-level `dark:` utilities.

- [ ] **Step 2: Verify no `dark:` remains in page file**

Run:
```bash
rg -n "dark:" app/vps-server/page.tsx
```

Expected: no output.

---

### Task 4: Replace VPS Section Constants With Variable-Based Utilities

**Files:**
- Modify: `components/vps-server/sections.tsx`

- [ ] **Step 1: Replace constants below `Counter`**

Replace the current constants:
```tsx
const shell = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const card = "rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-6 shadow-[0_18px_48px_rgba(2,6,23,0.10)] transition dark:border-slate-800 dark:bg-slate-900/80";
const sectionSoft = "bg-[var(--hv-brand-soft)] dark:bg-slate-900";
```

With:
```tsx
const shell = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const sectionSoft = "bg-[var(--vps-section-soft)]";
const headingText = "text-[var(--vps-heading)]";
const bodyText = "text-[var(--vps-text)]";
const mutedText = "text-[var(--vps-muted)]";
const card = "rounded-3xl border border-[var(--vps-card-border)] bg-[var(--vps-card-bg)] p-6 shadow-[0_18px_48px_rgba(2,6,23,0.10)] transition";
const panel = "rounded-3xl border border-[var(--vps-card-border)] bg-[var(--vps-panel-bg)] shadow-[0_18px_48px_rgba(2,6,23,0.10)]";
```

Expected: Reusable constants now use only VPS CSS variables.

---

### Task 5: Remove Tailwind `dark:` Classes From All VPS Sections

**Files:**
- Modify: `components/vps-server/sections.tsx`

- [ ] **Step 1: Replace heading classes**

Replace all instances of:
```tsx
text-[var(--hv-landing-heading)] dark:text-white
```

With:
```tsx
text-[var(--vps-heading)]
```

If inside a template literal where `headingText` is easier, use:
```tsx
${headingText}
```

- [ ] **Step 2: Replace muted paragraph classes**

Replace all instances of:
```tsx
text-[var(--hv-landing-muted)] dark:text-slate-300
```

With:
```tsx
text-[var(--vps-muted)]
```

- [ ] **Step 3: Replace dark muted small text**

Replace all instances of:
```tsx
text-[var(--hv-landing-muted)] dark:text-slate-400
```

With:
```tsx
text-[var(--vps-muted)]
```

- [ ] **Step 4: Replace border classes tied to landing vars**

Replace section-local component borders:
```tsx
border-[var(--hv-landing-border)]
```

With:
```tsx
border-[var(--vps-card-border)]
```

Do not replace unrelated imported component classes outside `components/vps-server/sections.tsx`.

- [ ] **Step 5: Replace card surface variables**

Replace:
```tsx
bg-[var(--hv-landing-surface-strong)]
```

With:
```tsx
bg-[var(--vps-card-bg)]
```

Expected: All section cards follow VPS route variables.

---

### Task 6: Fix Each Listed Component Wrapper And Panels

**Files:**
- Modify: `components/vps-server/sections.tsx`

- [ ] **Step 1: `VpsStatsBar` wrapper**

Replace:
```tsx
<section className="bg-white/80 px-4 py-12 text-[var(--hv-landing-heading)] dark:bg-slate-950 dark:text-white">
```

With:
```tsx
<section className="bg-[var(--vps-inverted-bg)] px-4 py-12 text-[var(--vps-inverted-text)]">
```

- [ ] **Step 2: `VpsStatsBar` stat card classes**

Replace:
```tsx
className="rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-6 text-center shadow-[0_18px_48px_rgba(2,6,23,0.08)] dark:border-white/10 dark:bg-white/[0.04]"
```

With:
```tsx
className="rounded-3xl border border-[var(--vps-card-border)] bg-[var(--vps-card-bg)] p-6 text-center shadow-[0_18px_48px_rgba(2,6,23,0.08)]"
```

Replace:
```tsx
className="font-heading text-4xl font-black text-[var(--hv-brand)] dark:text-sky-300"
```

With:
```tsx
className="font-heading text-4xl font-black text-[var(--hv-brand)]"
```

Replace:
```tsx
className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-[var(--hv-landing-muted)] dark:text-slate-400"
```

With:
```tsx
className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-[var(--vps-muted)]"
```

- [ ] **Step 3: `VpsPerformance` spec pills**

Replace:
```tsx
className="flex items-center gap-3 rounded-2xl bg-white/70 p-4 font-bold text-[var(--hv-landing-heading)] dark:bg-slate-950/60 dark:text-white"
```

With:
```tsx
className="flex items-center gap-3 rounded-2xl bg-[var(--vps-panel-bg)] p-4 font-bold text-[var(--vps-heading)]"
```

- [ ] **Step 4: `VpsControl` OS pill border**

Replace:
```tsx
className="rounded-full border border-[var(--hv-landing-border)] px-4 py-2 font-bold dark:border-slate-700"
```

With:
```tsx
className="rounded-full border border-[var(--vps-card-border)] px-4 py-2 font-bold text-[var(--vps-heading)]"
```

- [ ] **Step 5: `VpsNetwork` map panel**

Replace:
```tsx
className="relative overflow-hidden rounded-3xl border border-[var(--hv-landing-border)] bg-white/85 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.08)] dark:bg-slate-950"
```

With:
```tsx
className="relative overflow-hidden rounded-3xl border border-[var(--vps-card-border)] bg-[var(--vps-map-bg)] p-6 shadow-[0_20px_60px_rgba(2,6,23,0.08)]"
```

- [ ] **Step 6: `VpsOsTemplates` tab container and inactive tab**

Replace:
```tsx
className="mt-8 inline-flex rounded-2xl border border-[var(--hv-landing-border)] bg-white/70 p-2 dark:bg-slate-950/70"
```

With:
```tsx
className="mt-8 inline-flex rounded-2xl border border-[var(--vps-card-border)] bg-[var(--vps-panel-bg)] p-2"
```

Replace:
```tsx
: "text-[var(--hv-landing-heading)] dark:text-white"
```

With:
```tsx
: "text-[var(--vps-heading)]"
```

- [ ] **Step 7: `VpsMonitoring` dashboard**

Replace:
```tsx
className={`${card} text-[var(--hv-landing-heading)] dark:bg-slate-950 dark:text-white`}
```

With:
```tsx
className={`${card} text-[var(--vps-heading)]`}
```

Replace:
```tsx
className="rounded-2xl bg-sky-500/10 p-4 dark:bg-white/10"
```

With:
```tsx
className="rounded-2xl bg-sky-500/10 p-4"
```

Replace:
```tsx
className="text-sm text-[var(--hv-landing-muted)] dark:text-slate-400"
```

With:
```tsx
className="text-sm text-[var(--vps-muted)]"
```

Replace:
```tsx
<path d="M0 110 H400" className="stroke-slate-300 dark:stroke-white/15" />
```

With:
```tsx
<path d="M0 110 H400" stroke="currentColor" className="text-[var(--vps-card-border)]" />
```

- [ ] **Step 8: `VpsFinalCTA` wrapper, overlay, text, and secondary button**

Replace:
```tsx
<section className="relative overflow-hidden px-4 py-28 text-[var(--hv-landing-heading)] dark:text-white sm:px-6 lg:px-8">
```

With:
```tsx
<section className="relative overflow-hidden px-4 py-28 text-[var(--vps-heading)] sm:px-6 lg:px-8">
```

Replace:
```tsx
<div className="absolute inset-0 bg-white/82 dark:bg-slate-950/78" />
```

With:
```tsx
<div className="absolute inset-0 bg-[var(--vps-cta-overlay)]" />
```

Replace:
```tsx
<LockKeyhole className="mx-auto mb-5 h-10 w-10 text-orange-500 dark:text-orange-300" />
```

With:
```tsx
<LockKeyhole className="mx-auto mb-5 h-10 w-10 text-orange-500" />
```

Replace:
```tsx
className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-sky-700 dark:text-sky-100"
```

With:
```tsx
className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[var(--vps-text)]"
```

Replace:
```tsx
className="rounded-2xl border border-[var(--hv-landing-border)] bg-white/70 px-7 py-4 font-bold text-[var(--hv-landing-heading)] dark:border-white/40 dark:bg-transparent dark:text-white"
```

With:
```tsx
className="rounded-2xl border border-[var(--vps-card-border)] bg-[var(--vps-panel-bg)] px-7 py-4 font-bold text-[var(--vps-heading)]"
```

Replace:
```tsx
className="mt-5 text-sm font-bold text-sky-700 dark:text-sky-200"
```

With:
```tsx
className="mt-5 text-sm font-bold text-sky-700"
```

---

### Task 7: Remove Remaining `dark:` Usage From VPS Files

**Files:**
- Modify: `components/vps-server/sections.tsx`
- Modify: `app/vps-server/page.tsx`

- [ ] **Step 1: Search for remaining `dark:` utilities**

Run:
```bash
rg -n "dark:" app/vps-server/page.tsx components/vps-server/sections.tsx
```

Expected: no output.

- [ ] **Step 2: If matches remain, replace them with variables**

Use these direct replacements:
```text
dark:text-white -> remove, rely on text-[var(--vps-heading)]
dark:text-slate-300 -> remove, rely on text-[var(--vps-muted)] or text-[var(--vps-text)]
dark:text-slate-400 -> remove, rely on text-[var(--vps-muted)]
dark:bg-slate-950 -> remove, rely on bg-[var(--vps-panel-strong)] or bg-[var(--vps-map-bg)]
dark:bg-slate-900 -> remove, rely on bg-[var(--vps-section-soft)]
dark:border-* -> remove, rely on border-[var(--vps-card-border)]
```

Expected: all theme changes now come from `.hvx-vps-server` variables and body theme class.

---

### Task 8: Verify All Listed Sections Use Light/Dark Variables

**Files:**
- Verify: `components/vps-server/sections.tsx`

- [ ] **Step 1: Verify every component is present**

Run:
```bash
rg -n "export function Vps(StatsBar|PlanTypes|Performance|Control|Pricing|Network|Security|UseCases|Testimonials|DeployTimeline|ResourceCalculator|OsTemplates|Monitoring|AddOns|BlogTeaser|FinalCTA)" components/vps-server/sections.tsx
```

Expected: all listed component functions are present.

- [ ] **Step 2: Verify variable classes are used**

Run:
```bash
rg -n "--vps-|hvx-vps-server" app/vps-server/page.tsx components/vps-server/sections.tsx app/globals.css
```

Expected output includes:
```text
app/vps-server/page.tsx: hvx-vps-server
components/vps-server/sections.tsx: --vps-heading
components/vps-server/sections.tsx: --vps-muted
components/vps-server/sections.tsx: --vps-card-bg
app/globals.css: .hvx-vps-server
app/globals.css: body.hvx-theme-dark .hvx-vps-server
```

- [ ] **Step 3: Verify no accidental hardcoded dark-only wrappers remain**

Run:
```bash
rg -n "bg-slate-950|bg-slate-900|text-slate-300|text-slate-400|border-white/10|bg-white/10|bg-white/\[0\.04\]" components/vps-server/sections.tsx app/vps-server/page.tsx
```

Expected: no output. If output includes a primary colored button with `text-white`, that is acceptable only for `bg-[var(--hv-brand)] text-white` or `bg-orange-500 text-white`; do not change CTA contrast.

---

### Task 9: Build And Browser Verification

**Files:**
- Verify: full app build
- Verify: `/vps-server` route visually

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

- [ ] **Step 2: Start dev server for visual verification**

Run:
```bash
npm run dev
```

Expected output includes a local URL:
```text
Local: http://localhost:3000
```

- [ ] **Step 3: Verify route responds**

Run:
```bash
curl -I http://localhost:3000/vps-server
```

Expected:
```text
HTTP/1.1 200 OK
```

- [ ] **Step 4: Browser visual checklist**

In light mode, inspect:
```text
VpsStatsBar
VpsPlanTypes
VpsPerformance
VpsControl
VpsPricing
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

Expected:
```text
No section background is forced slate/black in light mode.
Cards are white or soft blue in light mode.
Headings are dark navy in light mode.
Descriptions are slate/blue-gray in light mode.
Pricing still works through the shared PricingSection.
```

Switch to dark mode using the Header toggle and inspect the same sections.

Expected:
```text
Sections use dark navy surfaces.
Cards use dark card backgrounds.
Text remains readable.
No light-only white card creates low contrast in dark mode.
```

---

## Self-Review

**Spec coverage:** This plan covers every component listed by the user and fixes the likely root cause: Tailwind `dark:` utilities are not the same theme mechanism as Hostvibe body theme classes.

**Placeholder scan:** No placeholders are present. Every replacement has exact file paths, exact commands, and exact expected output.

**Type consistency:** No new TypeScript types are introduced. Component names, exports, imports, and props remain unchanged.
