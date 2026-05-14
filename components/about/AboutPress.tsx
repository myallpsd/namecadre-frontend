"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useIsMobile } from "@/lib/use-is-mobile";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";

const press = [
  ["TechCrunch", "The hosting startup disrupting enterprise infrastructure"],
  ["Forbes", "50 Cloud Companies to Watch in 2025"],
  ["Wired", "How namecadre built 99.99% uptime from scratch"],
  ["PCMag", "Editor's Choice: Best VPS Hosting 2024"],
  ["G2", "Leader in Web Hosting, Fall 2024"],
  ["Cloudwards", "Best Value Hosting Provider 2025"],
] as const;

export default function AboutPress() {
  const isMobile = useIsMobile();
  return (
    <SectionWrapper id="about-press" className="bg-background py-20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="namecadre in the Press" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {press.map(([publication, title]) => (
            <motion.article key={publication} variants={fadeUp} whileHover={!isMobile ? { rotateY: 3, rotateX: -2, scale: 1.02 } : {}} className="rounded-2xl border border-border bg-card p-6 dark:border-border dark:bg-card">
              <h3 className="font-heading text-2xl font-bold text-foreground dark:text-foreground">{publication}</h3>
              <p className="mt-3 italic text-muted-foreground dark:text-muted-foreground">{title}</p>
              <Link href="#" className="mt-5 inline-flex font-semibold text-primary focus-visible:ring-2 focus-visible:ring-primary">Read Article →</Link>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
