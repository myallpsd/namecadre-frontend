"use client";

import { motion } from "motion/react";
import { Award, ShieldCheck, Star } from "lucide-react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { scaleIn, staggerContainer } from "@/lib/motion-variants";

const awards = [
  [Award, "Best Uptime 2024", "HostingAdvice Awards", "2024"],
  [ShieldCheck, "ISO 27001 Certified", "Information Security", "2025"],
  [Star, "Top Rated 2025", "Trustpilot", "2025"],
] as const;

export default function AboutAwards() {
  const logos = ["AWS Partner", "Cloudflare", "LiteSpeed", "cPanel", "Plesk", "WHM"];
  return (
    <SectionWrapper className="bg-primary/5 py-20 dark:bg-primary/10 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Recognition That Drives Us Forward" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {awards.map(([Icon, title, issuer, year]) => (
            <motion.article key={title} variants={scaleIn} className="rounded-2xl border border-border bg-card p-6 text-center dark:border-border dark:bg-card">
              <Icon className="mx-auto h-11 w-11 text-amber-500 dark:text-amber-400" />
              <h3 className="mt-4 font-heading text-xl font-bold text-foreground dark:text-foreground">{title}</h3>
              <p className="mt-1 text-muted-foreground dark:text-muted-foreground">{issuer}</p>
              <span className="mt-3 inline-flex rounded-full border border-amber-500/30 px-3 py-1 text-sm font-semibold text-amber-600 dark:text-amber-400">{year}</span>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 overflow-hidden">
          <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="flex min-w-max gap-4">
            {[...logos, ...logos].map((logo, i) => (
              <span key={`${logo}-${i}`} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground dark:border-border dark:bg-card dark:text-muted-foreground">{logo}</span>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
