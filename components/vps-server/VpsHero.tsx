"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Reveal, shell, VpsAIImage } from "./shared";

export function VpsHero() {
  const words = "Blazing Fast VPS. Full Root Access. Deploy in 60 Seconds.".split(" ");
  return (
    <section className="relative min-h-[90vh] overflow-hidden py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(var(--hv-brand-rgb),0.20),transparent_34%),linear-gradient(135deg,var(--vps-page-bg),var(--vps-section-soft))]" />
      <div className={`${shell} relative grid min-h-[72vh] items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]`}>
        <div>
          <Reveal>
            <p className="mb-5 inline-flex rounded-full border border-[var(--hv-brand-border)] bg-[var(--hv-brand-a12)] px-4 py-2 text-sm font-black text-[var(--hv-brand)]">
              KVM VPS hosting for builders
            </p>
          </Reveal>
          <h1 className="font-heading text-5xl font-black leading-[0.93] tracking-tight text-[var(--vps-heading)] sm:text-6xl lg:text-7xl">
            {words.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.045, duration: 0.55, ease: "easeOut" }}
                className="mr-3 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <Reveal delay={0.25}>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--vps-muted)]">
              Provision isolated compute, root SSH, NVMe storage, and global networking without waiting on sales or ticket queues.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#pricing" className="rounded-2xl bg-[var(--hv-brand)] px-7 py-4 text-center font-bold text-white shadow-[0_18px_42px_rgba(var(--hv-brand-rgb),0.32)] transition hover:bg-[var(--hv-brand-600)]">Deploy Now</Link>
              <Link href="#specs" className="rounded-2xl border border-[var(--vps-card-border)] bg-[var(--vps-panel-bg)] px-7 py-4 text-center font-bold text-[var(--vps-heading)] transition hover:border-[var(--hv-brand-border)]">View Specs</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {["NVMe SSD", "1 Gbps Network", "KVM Hypervisor"].map((b) => (
                <span key={b} className="rounded-full border border-sky-300/40 bg-sky-500/10 px-4 py-2 text-sm font-bold text-[var(--hv-brand)]">{b}</span>
              ))}
            </div>
          </Reveal>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} className="relative">
          <VpsAIImage src="/images/vps-server/hero-server-rack.png" prompt="powerful server rack with blue LED lights glowing in a dark premium data center, wide angle, cinematic depth of field, photorealistic, 8K" className="rounded-[2rem] shadow-[0_30px_100px_rgba(2,6,23,0.35)]" />
          <div className="absolute -bottom-5 left-6 rounded-2xl border border-orange-300/30 bg-orange-500 px-4 py-3 text-sm font-black text-white shadow-2xl">Instant deploy queue: online</div>
        </motion.div>
      </div>
    </section>
  );
}

