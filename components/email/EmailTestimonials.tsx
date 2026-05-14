"use client";

import { Star } from "lucide-react";
import { Reveal } from "@/components/email/Reveal";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";

export function EmailTestimonials() {
  const data = [
    ["AR", "NameCadre made the switch painless. Our team kept Outlook, but the reliability improved immediately.", "Ari Rahman", "Northline Studio"],
    ["MS", "The migration team handled years of inbox history and aliases in one evening. Support was precise.", "Mira Shah", "LedgerPeak"],
    ["JD", "Deliverability and spam control are noticeably better than our old host. The pricing is easy to justify.", "Jon Doyle", "Fieldmark Labs"],
  ] as const;

  return (
    <section className="bg-[var(--hv-brand-soft)] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <AnimatedHeadline text="Teams trust their inboxes to NameCadre." className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl" />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.map(([initials, quote, name, company], i) => (
            <Reveal key={name} delay={i * 0.08}>
              <article className="h-full rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hv-brand)] font-black text-white">{initials}</span>
                  <div>{Array.from({ length: 5 }).map((_, s) => <Star key={s} className="inline h-4 w-4 fill-amber-400 text-amber-400" />)}</div>
                </div>
                <p className="mt-6 leading-8 text-[var(--hv-landing-muted)]">“{quote}”</p>
                <p className="mt-6 font-heading font-bold text-[var(--hv-landing-heading)]">{name}</p>
                <p className="text-sm text-[var(--hv-landing-muted)]">{company}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
