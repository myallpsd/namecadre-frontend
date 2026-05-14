# Web Hosting Dark/Light Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `/web-hosting` as a premium modern page with dark/light theme support, existing header/footer, existing pricing integration restricted to Startup+Pro on this route, and image-based modern sections.

**Architecture:** Keep route composition in `app/web-hosting/page.tsx`, modular section components under `components/web-hosting/`, and route-scoped theme tokens in `app/globals.css`. Reuse the existing pricing component through a small adapter prop and filter tab visibility inside Hostvibe pricing section only for `/web-hosting`. Add generated image assets under `public/images/web-hosting/` and bind them to 6 visual sections.

**Tech Stack:** Next.js App Router, TypeScript, Tailwind, Framer Motion, existing Hostvibe header/footer + pricing system.

---

### Task 1: Theme + Composition Backbone

**Files:**
- Modify: `app/web-hosting/page.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Apply route-scoped theme container and tokenized background**
- [ ] **Step 2: Keep header/footer composition intact and ensure section wrappers use tokenized text/background**
- [ ] **Step 3: Validate dark/light mode follows header toggle classes (`body.hvx-theme-dark/light`)**

### Task 2: Pricing Restriction Adapter (Startup + Pro only)

**Files:**
- Modify: `components/pricing.tsx`
- Modify: `components/hostvibe/pricing/pricing-section.tsx`

- [ ] **Step 1: Add optional `allowedTabIds` prop at pricing adapter layer**
- [ ] **Step 2: Filter tabs in Hostvibe pricing section with safe fallback and no `/pricing` regression**
- [ ] **Step 3: Use `allowedTabIds={["startup","pro"]}` only on `/web-hosting`**

### Task 3: Rebuild Modern Sections + 6 Image-Based Blocks

**Files:**
- Modify: `components/web-hosting/HeroSection.tsx`
- Modify: `components/web-hosting/FeaturesGrid.tsx`
- Modify: `components/web-hosting/PerformanceSection.tsx`
- Modify: `components/web-hosting/HostingPlansTeaser.tsx`
- Modify: `components/web-hosting/TechStackSection.tsx`
- Modify: `components/web-hosting/ComparisonTable.tsx`
- Modify: `components/web-hosting/TestimonialsSection.tsx`
- Modify: `components/web-hosting/FaqSection.tsx`
- Modify: `components/web-hosting/CtaBanner.tsx`
- Create/Modify: `public/images/web-hosting/*`

- [ ] **Step 1: Implement unique modern layout refinements inspired by Hostinger/Spaceship style density**
- [ ] **Step 2: Add 6 image-based visual cards/sections using generated assets**
- [ ] **Step 3: Keep responsive behavior and dark/light visual parity for all sections**

### Task 4: Verification

**Files:**
- Verify only

- [ ] **Step 1: Run `npm run build`**
- [ ] **Step 2: Confirm `/web-hosting`, `/pricing`, `/domain-search` compile and render paths remain valid**
- [ ] **Step 3: Summarize changed files and residual risks**
