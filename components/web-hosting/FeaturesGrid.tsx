"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Database, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import { containerVariants, defaultViewport, fadeUpVariants } from "@/lib/animations";

type FeaturePoint = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
};

const points: FeaturePoint[] = [
  {
    icon: Database,
    title: "Tier-IV Data Centers",
    description: "Redundant cooling, premium peering, and hardware-level failover.",
  },
  {
    icon: Globe2,
    title: "Global Reach",
    description: "Latency-aware delivery paths for consistently fast page rendering.",
  },
  {
    icon: ShieldCheck,
    title: "Threat Protection",
    description: "Traffic filtering and hardened network perimeter by default.",
  },
  {
    icon: Sparkles,
    title: "Setup in Minutes",
    description: "Provision domains, SSL, and app installs without touching terminal commands.",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={defaultViewport}>
          <motion.p variants={fadeUpVariants} custom={0} className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Platform Foundation
          </motion.p>
          <motion.h2 variants={fadeUpVariants} custom={1} className="mt-3 font-heading text-4xl font-bold text-[var(--wh-text)] md:text-5xl">
            Infrastructure that feels premium from day one
          </motion.h2>
          <motion.p variants={fadeUpVariants} custom={2} className="mt-4 max-w-xl text-lg text-[var(--wh-muted)]">
            From rack-level reliability to user-facing speed, every layer is tuned for predictable performance.
          </motion.p>

          <motion.div variants={fadeUpVariants} custom={3} className="mt-8 space-y-4">
            {points.map((point) => {
              const Icon = point.icon;
              return (
                <article
                  key={point.title}
                  className="rounded-2xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-5 transition hover:border-blue-500/40 hover:bg-[var(--wh-hover)]"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10">
                      <Icon className="h-5 w-5 text-blue-300" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[var(--wh-text)]">{point.title}</h3>
                      <p className="mt-1 text-sm text-[var(--wh-muted)]">{point.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.7 }}
          className="space-y-5"
        >
          <div className="overflow-hidden rounded-3xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-2">
            <Image
              src="/images/web-hosting/features-datacenter.png"
              alt="Data center operations view"
              width={1200}
              height={840}
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            See matching plans <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
