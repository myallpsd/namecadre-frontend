"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AIImage } from "@/lib/ai-image";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { scaleIn, staggerContainer } from "@/lib/motion-variants";

export default function AboutCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <SectionWrapper className="relative overflow-hidden bg-primary/5 py-20 dark:bg-primary/10 md:py-28" variants={staggerContainer}>
      <div ref={ref} className="absolute inset-0 z-0 overflow-hidden">
        <motion.div style={{ y }}>
          <AIImage src="/images/about/about-cta.png" className="h-full rounded-none" prompt="dramatic wide-angle view of a server room with rows of glowing blue and white server racks, cinematic depth of field, professional data center, ultra HD 8K" />
        </motion.div>
      </div>
      <div className="absolute inset-0 z-10 bg-background/80 dark:bg-background/85" />
      <div className="relative z-20 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div variants={scaleIn}>
          <AnimatedHeadline text="Become Part of Our Story" className="font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-5xl" />
          <p className="mx-auto mt-5 max-w-3xl text-lg text-muted-foreground dark:text-muted-foreground">Join 50,000+ businesses who trust namecadre to keep their online presence alive.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/pricing" className="rounded-xl bg-primary px-7 py-3 font-semibold text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary">Start Hosting Today</Link>
            <Link href="/contact" className="rounded-xl border border-border bg-background px-7 py-3 font-semibold text-foreground dark:border-border dark:bg-background dark:text-foreground focus-visible:ring-2 focus-visible:ring-primary">Contact Our Team</Link>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-medium text-foreground dark:text-foreground">
            <span>✓ No Setup Fee</span><span>✓ 30-Day Money-Back</span><span>✓ Free Migration</span>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
