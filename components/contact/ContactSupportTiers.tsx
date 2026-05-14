"use client";

import { motion } from "motion/react";
import { Headphones, Headset, Check } from "lucide-react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { scaleIn, staggerContainer, zoomDepth } from "@/lib/motion-variants";

const tiers = [
  { name: "Standard Support", included: "All plans", channels: "Email + Help Center", response: "< 24 hours", features: 5, icon: Headphones, accent: "text-muted-foreground" },
  { name: "Priority Support", included: "Business plans", channels: "Email + Live Chat + Phone", response: "< 2 hours", features: 7, icon: Headphones, accent: "text-primary", popular: true },
  { name: "Enterprise Support", included: "Enterprise plans", channels: "All + Dedicated Manager", response: "< 15 minutes", features: 9, icon: Headset, accent: "text-amber-500 dark:text-amber-400" },
];

export default function ContactSupportTiers() {
  return (
    <SectionWrapper className="bg-background py-20 md:py-28" variants={zoomDepth}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Support for Every Plan" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <p className="mt-4 text-center text-muted-foreground dark:text-muted-foreground">Not sure what support level you have? Check below.</p>
        <motion.div variants={staggerContainer} className="mt-10 grid gap-6 lg:grid-cols-3">
          {tiers.map((t) => {
            const Icon = t.icon;
            return <motion.div key={t.name} variants={scaleIn} whileHover={{ rotateX: 2, rotateY: -2, y: -4 }} className={`rounded-2xl border bg-card p-6 dark:bg-card ${t.popular ? "border-primary" : "border-border dark:border-border"}`}>
              <Icon className={`h-8 w-8 ${t.accent}`} />
              {t.popular && <span className="mt-2 inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">Most Popular</span>}
              <h3 className="mt-3 font-heading text-xl text-foreground dark:text-foreground">{t.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground dark:text-muted-foreground">Included in: {t.included}</p>
              <p className="text-sm text-muted-foreground dark:text-muted-foreground">Channels: {t.channels}</p>
              <p className="text-sm text-muted-foreground dark:text-muted-foreground">Response Time: {t.response}</p>
              <ul className="mt-4 space-y-2">{Array.from({ length: t.features }).map((_, i) => <li key={i} className="inline-flex items-center gap-2 text-sm text-foreground dark:text-foreground"><Check className="h-4 w-4 text-primary" />Feature {i + 1}</li>)}</ul>
              <button className="mt-5 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground dark:border-border dark:bg-background dark:text-foreground focus-visible:ring-2 focus-visible:ring-primary">{t.popular ? "Upgrade Plan" : "Contact Sales"}</button>
            </motion.div>;
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
