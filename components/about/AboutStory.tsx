"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipLeft, flipRight, staggerContainer } from "@/lib/motion-variants";

export default function AboutStory() {
  const { ref, y } = useParallax(0.11);

  return (
    <SectionWrapper className="bg-background py-20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div variants={flipLeft} className="order-2 lg:order-1">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary">Our Story</p>
          <AnimatedHeadline text="Born From a Developer's Frustration" className="mt-3 font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
          <p className="mt-5 leading-8 text-muted-foreground dark:text-muted-foreground">NameCadre started in 2018 when our founder was repeatedly burned by unstable hosting and slow support cycles.</p>
          <p className="mt-4 leading-8 text-muted-foreground dark:text-muted-foreground">We built a hosting stack that favored developer ergonomics, transparent operations, and measurable reliability over marketing noise.</p>
          <p className="mt-4 leading-8 text-muted-foreground dark:text-muted-foreground">Six years later, we support more than 50,000 customers with the same engineering-first mindset.</p>
          <Link href="#about-press" className="mt-6 inline-flex font-semibold text-primary focus-visible:ring-2 focus-visible:ring-primary">Read the full founder&apos;s story →</Link>
        </motion.div>
        <motion.div variants={flipRight} className="order-1 lg:order-2">
          <div ref={ref} className="relative overflow-hidden rounded-2xl">
            <motion.div style={{ y }}>
              <AIImage src="/images/about/about-story.png" aspect="vertical" prompt="solo developer working late at night at a desk with multiple monitors showing server dashboards and code, cinematic blue and amber light, focused and determined, photorealistic, 8K" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
