"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Star } from "lucide-react";
import { containerVariants, defaultViewport, fadeUpVariants } from "@/lib/animations";

const highlights = ["99.9% uptime SLA", "Managed migration", "Global edge acceleration"];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-6 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="max-w-2xl"
        >
          <motion.p
            variants={fadeUpVariants}
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-300"
          >
            <span aria-hidden>Infra-grade Hosting</span>
          </motion.p>

          <motion.h1
            variants={fadeUpVariants}
            custom={1}
            className="mt-6 font-heading text-4xl font-bold tracking-tight text-[var(--wh-text)] sm:text-5xl lg:text-6xl"
          >
            Modern Web Hosting for Teams Shipping Fast
          </motion.h1>

          <motion.p variants={fadeUpVariants} custom={2} className="mt-5 text-lg text-[var(--wh-muted)]">
            NVMe compute, global traffic routing, and real support. Built for launches, migrations, and everyday growth.
          </motion.p>

          <motion.div variants={fadeUpVariants} custom={3} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#pricing"
              className="rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-[var(--wh-text)] transition hover:bg-blue-500"
            >
              Launch from $2.99/mo
            </a>
            <a
              href="#pricing"
              className="rounded-xl border border-[var(--wh-border-strong)] px-6 py-3 text-base font-semibold text-[var(--wh-text)] transition hover:bg-[var(--wh-hover)]"
            >
              Compare plans
            </a>
          </motion.div>

          <motion.ul variants={fadeUpVariants} custom={4} className="mt-7 grid gap-2 text-sm text-[var(--wh-soft)] sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUpVariants} custom={5} className="mt-7 flex items-center gap-4 text-sm text-[var(--wh-muted)]">
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>Trusted by 2M+ websites</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-2 shadow-2xl shadow-blue-500/10">
            <Image
              src="/images/web-hosting/hero-infra.png"
              alt="Hosting infrastructure dashboard"
              width={1200}
              height={900}
              className="h-auto w-full rounded-2xl object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-black/35 p-4 backdrop-blur-md">
              <p className="text-sm font-medium text-white/95">Edge health stable across all regions</p>
              <p className="mt-1 text-xs text-white/80">Auto-healing workloads and intelligent failover routing enabled.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
