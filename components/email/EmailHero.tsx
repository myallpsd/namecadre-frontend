"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { AIImage } from "@/lib/ai-image";

export function EmailHero() {
  const words = "Professional Email Hosting Built for Serious Teams".split(" ");

  return (
    <section className="relative min-h-[90vh] overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(var(--hv-brand-rgb),0.18),transparent_32%),linear-gradient(135deg,var(--hv-landing-bg),var(--hv-brand-soft))]" />
      <div className="relative mx-auto grid min-h-[72vh] max-w-7xl items-center gap-12 lg:grid-cols-[0.94fr_1.06fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex rounded-full border border-[var(--hv-brand-border)] bg-[var(--hv-brand-a12)] px-4 py-2 text-sm font-bold text-[var(--hv-brand)]"
          >
            Business email with human support
          </motion.p>
          <h1 className="font-heading text-5xl font-black leading-[0.93] tracking-tight text-[var(--hv-landing-heading)] sm:text-6xl lg:text-7xl">
            {words.map((word, index) => (
              <motion.span
                key={word + index}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.055, duration: 0.55, ease: "easeOut" }}
                className="mr-3 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.55 }}
            className="mt-7 max-w-2xl text-lg leading-8 text-[var(--hv-landing-muted)]"
          >
            Secure branded inboxes, generous storage, migration help, and domain-ready delivery tools without enterprise complexity.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.55 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="#pricing" className="rounded-2xl bg-[var(--hv-brand)] px-7 py-4 text-center font-bold text-white shadow-[0_18px_42px_rgba(var(--hv-brand-rgb),0.32)] transition hover:bg-[var(--hv-brand-600)]">Get Started</Link>
            <Link href="#pricing" className="rounded-2xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface)] px-7 py-4 text-center font-bold text-[var(--hv-landing-heading)] transition hover:border-[var(--hv-brand-border)]">See Plans</Link>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, x: 64 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.28, duration: 0.8, ease: "easeOut" }} className="relative">
          <AIImage src="/images/email/hero-email-client.png" prompt="modern email client interface on laptop screen, clean inbox with blue accents, professional workspace, soft light, photorealistic" className="rounded-[2rem] shadow-[0_30px_90px_rgba(15,23,42,0.28)]" />
          <div className="absolute -left-4 top-6 rounded-2xl border border-emerald-300/40 bg-emerald-500 px-4 py-3 text-sm font-black text-white shadow-2xl">✓ 99.9% Uptime SLA</div>
        </motion.div>
      </div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }} className="absolute bottom-7 left-1/2 h-10 w-6 -translate-x-1/2 rounded-full border-2 border-[var(--hv-brand)]"><span className="mx-auto mt-2 block h-2 w-2 rounded-full bg-[var(--hv-brand)]" /></motion.div>
    </section>
  );
}
