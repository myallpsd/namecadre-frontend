"use client";

import { Star } from "lucide-react";
import { Reveal } from "@/components/email/Reveal";
import { designContract } from "@/lib/design-contract";

export function EmailTrustBar() {
  return (
    <Reveal>
      <section className="border-y border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface)] py-8">
        <div className={`${designContract.container} flex flex-col items-center gap-6 lg:flex-row lg:justify-between`}>
          <p className="font-heading text-xl font-bold text-[var(--hv-landing-heading)]">Trusted by 12,000+ businesses</p>
          <div className="grid grid-cols-5 gap-3 opacity-70">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} viewBox="0 0 120 36" className="h-8 w-20">
                <rect x="4" y="8" width="112" height="20" rx="8" fill="currentColor" className="text-[var(--hv-landing-muted)]" />
              </svg>
            ))}
          </div>
          <div className="flex items-center gap-1 text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
            <span className="ml-2 text-sm font-bold text-[var(--hv-landing-heading)]">4.9/5</span>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
