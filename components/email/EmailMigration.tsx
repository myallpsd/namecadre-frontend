"use client";

import Link from "next/link";
import { RefreshCcw } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { fadeLeft, fadeRight } from "@/lib/motion-variants";
import { Reveal } from "@/components/email/Reveal";

export function EmailMigration() {
  const benefits = [
    "Mailbox, alias, and folder migration",
    "MX and DNS guidance",
    "Zero-downtime cutover planning",
    "Post-migration deliverability checks",
  ];

  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant={fadeLeft}>
          <AIImage src="/images/email/migration-server-room.png" prompt="IT professional migrating email data, server room with glowing racks, cinematic blue and white tones, professional photography" />
        </Reveal>
        <Reveal variant={fadeRight}>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--hv-brand)]">Migration</p>
          <h2 className="mt-3 font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Switch in Under 24 Hours — We Handle Everything</h2>
          <ul className="mt-8 space-y-4">
            {benefits.map((item) => (
              <li key={item} className="flex gap-3 text-[var(--hv-landing-heading)]"><RefreshCcw className="mt-1 h-5 w-5 text-[var(--hv-brand)]" /><span className="font-bold">{item}</span></li>
            ))}
          </ul>
          <Link href="#email-cta" className="mt-9 inline-flex rounded-2xl bg-[var(--hv-brand)] px-7 py-4 font-bold text-white">Migrate Free</Link>
        </Reveal>
      </div>
    </section>
  );
}
