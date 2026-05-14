"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { fadeLeft, fadeRight } from "@/lib/motion-variants";
import { Reveal } from "@/components/email/Reveal";

export function EmailSecurity() {
  const items = ["SSL/TLS Encryption", "SPF/DKIM/DMARC", "2FA", "Anti-phishing", "Daily Backups"];

  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant={fadeLeft}>
          <h2 className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Enterprise-grade Security for Every Inbox</h2>
          <p className="mt-5 text-lg leading-8 text-[var(--hv-landing-muted)]">Protection is built into the mailbox, domain records, and access layer so small teams get serious controls from day one.</p>
          <ul className="mt-8 space-y-4">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-3 font-bold text-[var(--hv-landing-heading)]"><Check className="h-5 w-5 text-emerald-500" />{item}</li>
            ))}
          </ul>
          <Link href="#pricing" className="mt-9 inline-flex rounded-2xl bg-[var(--hv-brand)] px-7 py-4 font-bold text-white">Secure My Inbox</Link>
        </Reveal>
        <Reveal variant={fadeRight}>
          <AIImage src="/images/email/security-lock-envelope.png" aspect="vertical" prompt="cybersecurity email protection concept, lock icon with email envelope, dark blue tones, neon glow, digital art, 4K" />
        </Reveal>
      </div>
    </section>
  );
}
