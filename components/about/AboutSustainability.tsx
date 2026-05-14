"use client";

import { motion } from "motion/react";
import { Leaf, Recycle, Sun } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipLeft, flipRight, staggerContainer } from "@/lib/motion-variants";

const stats = [
  [Leaf, "Carbon Neutral Since 2023"],
  [Recycle, "95% Hardware Recycled"],
  [Sun, "60% Solar Powered Today"],
] as const;

export default function AboutSustainability() {
  const { ref, y } = useParallax(0.1);
  return (
    <SectionWrapper className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div variants={flipLeft}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary">Planet-Conscious Hosting</p>
          <AnimatedHeadline text="100% Renewable Energy by 2026" className="mt-3 font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
          <p className="mt-5 leading-8 text-muted-foreground dark:text-muted-foreground">Our sustainability roadmap prioritizes lower-carbon data center operations and measurable environmental outcomes.</p>
          <p className="mt-4 leading-8 text-muted-foreground dark:text-muted-foreground">We are scaling solar-powered facilities, optimizing power usage effectiveness, and replacing older hardware with energy-efficient compute profiles.</p>
          <p className="mt-4 leading-8 text-muted-foreground dark:text-muted-foreground">We also partner with certified offset and recycling programs to keep our infrastructure lifecycle responsible end to end.</p>
          <div className="mt-6 space-y-3">
            {stats.map(([Icon, label]) => <div key={label} className="flex items-center gap-3 text-foreground dark:text-foreground"><Icon className="h-5 w-5 text-primary" />{label}</div>)}
          </div>
        </motion.div>
        <motion.div variants={flipRight}>
          <div ref={ref} className="relative overflow-hidden rounded-2xl">
            <motion.div style={{ y }}>
              <AIImage src="/images/about/about-sustainability.png" aspect="vertical" prompt="solar panels on top of a modern white data center building surrounded by green trees, bright blue sky, clean energy, aerial wide shot, photorealistic, 8K" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
