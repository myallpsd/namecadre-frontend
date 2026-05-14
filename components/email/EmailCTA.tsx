"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { Reveal } from "@/components/email/Reveal";

export function EmailCTA() {
  return (
    <section id="email-cta" className="relative overflow-hidden px-4 py-24 text-white sm:px-6 lg:px-8">
      <AIImage src="/images/email/cta-network-background.png" prompt="abstract blue digital network communication background, dark, high resolution, professional" className="absolute inset-0 h-full rounded-none" />
      <div className="absolute inset-0 bg-background/80 dark:bg-background/85" />
      <Reveal className="relative mx-auto max-w-4xl text-center">
        <Sparkles className="mx-auto mb-5 h-10 w-10 text-amber-300" />
        <h2 className="font-heading text-4xl font-black md:text-6xl">Professional Email Hosting Starts at $2.99/mo</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-foreground/85">Launch branded email with security, migration help, and reliable delivery built in.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="#pricing" className="rounded-2xl bg-white px-7 py-4 font-bold text-[var(--hv-brand)]">Start Free Trial</Link>
          <Link href="/contact" className="rounded-2xl border border-white/40 px-7 py-4 font-bold text-white">Talk to Sales</Link>
        </div>
      </Reveal>
    </section>
  );
}
