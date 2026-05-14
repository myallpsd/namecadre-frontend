"use client";

import { motion } from "motion/react";
import { Eye, HeartHandshake, Lightbulb, Lock, ShieldCheck, Zap } from "lucide-react";
import { useIsMobile } from "@/lib/use-is-mobile";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { staggerContainer, tiltIn } from "@/lib/motion-variants";

const values = [
  [ShieldCheck, "Reliability", "We treat every millisecond of downtime as a personal failure."],
  [Eye, "Transparency", "No hidden fees. No surprise bills. Ever."],
  [Zap, "Speed", "Performance is not a feature. It's a promise."],
  [HeartHandshake, "Support", "Real humans. Real answers. Any time you need."],
  [Lightbulb, "Innovation", "We ship improvements before our customers ask for them."],
  [Lock, "Security", "Your data is treated as if it were our own."],
] as const;

export default function AboutValues() {
  const isMobile = useIsMobile();
  return (
    <SectionWrapper className="bg-background py-20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="The Principles We Never Compromise On" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-muted-foreground dark:text-muted-foreground">Our operating values are the foundation behind every release, migration, and support response.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {values.map(([Icon, title, desc]) => (
            <motion.article
              key={title}
              variants={tiltIn}
              whileHover={!isMobile ? { rotateY: 4, rotateX: -4, scale: 1.03 } : {}}
              className="group rounded-2xl border border-border bg-card p-6 dark:border-border dark:bg-card"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Icon className="h-12 w-12 text-primary dark:text-primary" />
              <h3 className="mt-5 font-heading text-xl font-semibold text-foreground dark:text-foreground">{title}</h3>
              <p className="mt-3 text-muted-foreground dark:text-muted-foreground">{desc}</p>
              <div className="mt-6 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
