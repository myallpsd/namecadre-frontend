"use client";

import { motion } from "motion/react";
import { Target, Telescope } from "lucide-react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipLeft, flipRight, flipUp, staggerContainer } from "@/lib/motion-variants";

export default function AboutMissionVision() {
  return (
    <SectionWrapper id="about-mission" className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 md:divide-x md:divide-border dark:md:divide-border">
          <motion.article variants={flipLeft} className="rounded-2xl border border-border bg-card p-7 dark:border-border dark:bg-card md:mr-6">
            <Target className="h-12 w-12 text-primary dark:text-primary" />
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary">Our Mission</p>
            <AnimatedHeadline text="Empowering Every Business with Reliable Hosting" className="mt-3 font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
            <p className="mt-4 text-base leading-8 text-muted-foreground dark:text-muted-foreground">We make enterprise-grade infrastructure accessible to startups and growing teams. Our platform blends speed, security, and predictable pricing so teams can scale with confidence. We build for reliability first and complexity last.</p>
          </motion.article>

          <motion.article variants={flipRight} className="rounded-2xl border border-border bg-card p-7 dark:border-border dark:bg-card md:ml-6">
            <Telescope className="h-12 w-12 text-primary dark:text-primary" />
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary">Our Vision</p>
            <AnimatedHeadline text="A World Where the Internet Works for Everyone" className="mt-3 font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
            <p className="mt-4 text-base leading-8 text-muted-foreground dark:text-muted-foreground">We believe downtime should be exceptional, not expected. We are building a future where hosting is resilient by default and accessible globally. Every release aims to remove friction between businesses and their customers.</p>
          </motion.article>
        </div>

        <motion.blockquote variants={flipUp} className="mt-10 rounded-2xl border-l-4 border-primary bg-card p-7 font-heading text-2xl italic text-primary dark:bg-card dark:text-primary md:text-3xl">
          The best infrastructure is the kind you never have to think about.
        </motion.blockquote>
      </div>
    </SectionWrapper>
  );
}
