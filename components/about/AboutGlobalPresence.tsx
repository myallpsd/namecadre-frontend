"use client";

import { motion } from "motion/react";
import dynamic from "next/dynamic";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipUp, staggerContainer } from "@/lib/motion-variants";

const AboutGlobalPresenceMap = dynamic(
  () => import("@/components/about/AboutGlobalPresenceMap"),
  { ssr: false }
);

const locs = [
  ["New York", "North America", "8ms", "🇺🇸", 40.7128, -74.006],
  ["London", "Europe", "12ms", "🇬🇧", 51.5074, -0.1278],
  ["Frankfurt", "Europe", "14ms", "🇩🇪", 50.1109, 8.6821],
  ["Singapore", "APAC", "21ms", "🇸🇬", 1.3521, 103.8198],
  ["Tokyo", "APAC", "19ms", "🇯🇵", 35.6762, 139.6503],
  ["Sydney", "APAC", "25ms", "🇦🇺", -33.8688, 151.2093],
] as const;

export default function AboutGlobalPresence() {
  return (
    <SectionWrapper className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Global Infrastructure, Local Reliability" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
          <motion.div variants={flipUp} className="relative overflow-hidden rounded-2xl border border-border bg-card p-4 dark:border-border dark:bg-card">
            <AboutGlobalPresenceMap locs={locs} />
          </motion.div>
          <motion.div variants={staggerContainer} className="grid gap-4 sm:grid-cols-2">
            {locs.map(([city, region, latency, flag]) => (
              <motion.article key={city} variants={flipUp} className="rounded-2xl border border-border bg-card p-5 dark:border-border dark:bg-card">
                <p className="text-2xl">{flag}</p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-foreground dark:text-foreground">{city}</h3>
                <p className="text-sm text-muted-foreground dark:text-muted-foreground">{region}</p>
                <span className="mt-3 inline-flex rounded-full bg-pink-500/15 px-3 py-1 text-sm font-semibold text-pink-600 dark:text-pink-400">{latency}</span>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
