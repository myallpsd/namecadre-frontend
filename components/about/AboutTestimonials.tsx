"use client";

import { motion } from "motion/react";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipUp, staggerContainer, tiltIn } from "@/lib/motion-variants";
import { useIsMobile } from "@/lib/use-is-mobile";

const quotes = [
  ["namecadre has been the backbone of our business. Zero downtime in 3 years.", "James R.", "CTO", "ShopFlow Inc."],
  ["Migrated 40 domains in one afternoon. Their support team made it seamless.", "Amara N.", "Founder", "AgencyPro"],
  ["The VPS performance is ridiculous for the price. Competitors can't match it.", "Daniel K.", "DevOps Lead", "CodeStack"],
] as const;

export default function AboutTestimonials() {
  const isMobile = useIsMobile();
  const { ref, y } = useParallax(0.1);
  return (
    <SectionWrapper className="bg-background py-20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="What Our Customers Say About Us" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <motion.div ref={ref} variants={flipUp} className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl">
          <motion.div style={{ y }}>
            <AIImage src="/images/about/about-testimonials.png" aspect="horizontal" prompt="happy business owner at laptop in a bright café, reviewing a dashboard with uptime graphs, satisfied expression, warm natural light, photorealistic, 8K, editorial" />
          </motion.div>
        </motion.div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {quotes.map(([quote, name, role, company]) => (
            <motion.article key={name} variants={tiltIn} whileHover={!isMobile ? { rotateY: 4, rotateX: -4, scale: 1.03 } : {}} className="rounded-2xl border border-border bg-card p-6 dark:border-border dark:bg-card">
              <p className="text-amber-500 dark:text-amber-400">★★★★★</p>
              <p className="mt-3 text-muted-foreground dark:text-muted-foreground">“{quote}”</p>
              <p className="mt-5 font-heading text-lg font-semibold text-foreground dark:text-foreground">{name}</p>
              <p className="text-sm text-muted-foreground dark:text-muted-foreground">{role}, {company}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
