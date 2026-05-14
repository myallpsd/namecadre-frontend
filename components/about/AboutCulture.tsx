"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { BookOpen, Calendar, Globe2, TrendingUp } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipLeft, flipRight, staggerContainer } from "@/lib/motion-variants";

const points = [
  [Globe2, "Fully remote-first since day one"],
  [Calendar, "4-day work week with no overtime culture"],
  [TrendingUp, "Every team member is a shareholder"],
  [BookOpen, "Learning budget of $2,000/year per person"],
] as const;

export default function AboutCulture() {
  const { ref, y } = useParallax(0.1);
  return (
    <SectionWrapper className="bg-background py-20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div variants={flipLeft}>
          <div ref={ref} className="relative overflow-hidden rounded-2xl">
            <motion.div style={{ y }}>
              <AIImage src="/images/about/about-culture.png" aspect="horizontal" prompt="diverse tech company team having a casual standup meeting in a bright modern office with plants and whiteboards, collaborative atmosphere, photorealistic, editorial style, 8K" />
            </motion.div>
          </div>
        </motion.div>
        <motion.div variants={flipRight}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary">Life at namecadre</p>
          <AnimatedHeadline text="A Culture Built on Trust and Ownership" className="mt-3 font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
          <ul className="mt-6 space-y-4">
            {points.map(([Icon, text]) => (
              <li key={text} className="flex gap-3 text-foreground dark:text-foreground"><Icon className="mt-1 h-5 w-5 text-primary" />{text}</li>
            ))}
          </ul>
          <Link href="#" className="mt-7 inline-flex rounded-xl border border-border bg-background px-5 py-3 font-semibold text-foreground dark:border-border dark:bg-background dark:text-foreground focus-visible:ring-2 focus-visible:ring-primary">See Open Positions →</Link>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
