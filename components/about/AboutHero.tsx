"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipRight, flipUp, staggerContainer, zoomDepth } from "@/lib/motion-variants";

export default function AboutHero() {
  const { ref, y } = useParallax(0.12);
  const pills = ["Since 2018", "99.99% Uptime", "50K+ Customers"];

  return (
    <SectionWrapper id="about-hero" className="bg-background py-20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto grid min-h-[90vh] max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div variants={flipUp}>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary dark:text-primary">Our Story</p>
          <AnimatedHeadline
            as="h1"
            text="We Build the Infrastructure the Internet Runs On"
            className="mt-4 font-heading text-5xl font-black leading-[1.02] text-foreground dark:text-foreground md:text-6xl lg:text-7xl"
          />
          <motion.p variants={flipUp} className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground dark:text-muted-foreground md:text-xl">
            NameCadre helps businesses launch faster with reliable hosting, transparent support, and performance-first infrastructure.
            We design systems that stay stable under pressure so teams can focus on growth.
          </motion.p>
          <motion.div variants={flipUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="#about-team" className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary">Meet the Team</Link>
            <Link href="#about-mission" className="rounded-xl border border-border bg-background px-6 py-3 font-semibold text-foreground dark:border-border dark:bg-background dark:text-foreground focus-visible:ring-2 focus-visible:ring-primary">Our Mission</Link>
          </motion.div>
          <motion.div variants={staggerContainer} className="mt-8 flex flex-wrap gap-3">
            {pills.map((pill) => (
              <motion.span key={pill} variants={flipUp} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground dark:border-border dark:bg-card dark:text-foreground">
                {pill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div variants={flipRight}>
          <div ref={ref} className="relative overflow-hidden rounded-2xl">
            <motion.div style={{ y }} variants={zoomDepth}>
              <AIImage
                aspect="horizontal"
                src="/images/about/about-hero.png"
                prompt="diverse professional tech team collaborating around a large monitor in a modern bright open-plan office, warm natural light, genuine smiles, photorealistic, 8K, editorial photography"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
