export const designContract = {
  container: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
  sectionY: "py-20 md:py-28",
  sectionYCompact: "py-16 md:py-20",
  headingHero: "font-heading text-5xl md:text-6xl lg:text-7xl",
  headingSection: "font-heading text-3xl md:text-4xl",
  subheading: "font-body text-lg md:text-xl text-[var(--muted-foreground)]",
  card: "rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-[0_18px_48px_rgba(2,6,23,0.10)]",
  buttonPrimary:
    "inline-flex items-center justify-center rounded-2xl bg-[var(--primary)] px-6 py-3 font-bold text-[var(--primary-foreground)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]",
  buttonGhost:
    "inline-flex items-center justify-center rounded-2xl border border-[var(--border)] bg-transparent px-6 py-3 font-bold text-[var(--foreground)] transition hover:bg-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]",
} as const;

