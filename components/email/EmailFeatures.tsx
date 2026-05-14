"use client";

import { Cloud, Globe2, Laptop, ShieldCheck, Smartphone, Wifi } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { fadeRight, fadeUp } from "@/lib/motion-variants";
import { Reveal } from "@/components/email/Reveal";
import { SectionWrapper } from "@/components/SectionWrapper";

const features = [
  [Globe2, "Custom Domain Email", "Build trust with addresses like you@yourdomain.com."],
  [Cloud, "50GB Mailbox", "Room for conversations, files, contracts, and archives."],
  [ShieldCheck, "Spam & Virus Protection", "Layered filtering keeps threats away from every inbox."],
  [Laptop, "Webmail Access", "Sign in from any browser with a clean, fast interface."],
  [Wifi, "IMAP/POP3/SMTP", "Use your favorite email client without vendor lock-in."],
  [Smartphone, "Mobile Sync", "Stay current across iOS, Android, desktop, and web."],
] as const;

export function EmailFeatures() {
  return (
    <SectionWrapper className="px-4 py-24 sm:px-6 lg:px-8" variants={fadeUp}>
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--hv-brand)]">Features</p>
          <h2 className="mt-3 font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Everything your inbox needs to look professional.</h2>
          <p className="mt-4 text-lg text-[var(--hv-landing-muted)]">Clean tools for day-one setup and long-term reliability.</p>
        </Reveal>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map(([Icon, title, desc], i) => (
              <Reveal key={title} delay={i * 0.05}>
                <article className="h-full rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-6 shadow-[0_16px_44px_rgba(2,6,23,0.08)]">
                  <Icon className="mb-5 h-9 w-9 text-[var(--hv-brand)]" />
                  <h3 className="font-heading text-xl font-bold text-[var(--hv-landing-heading)]">{title}</h3>
                  <p className="mt-3 leading-7 text-[var(--hv-landing-muted)]">{desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal variant={fadeRight}>
            <AIImage src="/images/email/features-security-shield.png" aspect="vertical" prompt="email security shield glowing with blue light, digital protection concept, dark background, cinematic lighting, 3D render" className="h-full" />
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
