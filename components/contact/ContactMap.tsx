"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipLeft, scaleIn, staggerContainer } from "@/lib/motion-variants";

const zones = [
  { city: "New York", tz: "America/New_York", label: "EST (UTC-5)", x: 25, y: 35 },
  { city: "London", tz: "Europe/London", label: "GMT (UTC+0)", x: 48, y: 28 },
  { city: "Singapore", tz: "Asia/Singapore", label: "SGT (UTC+8)", x: 72, y: 52 },
];

export default function ContactMap() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  const dots = useMemo(() => Array.from({ length: 3200 }, (_, i) => ({ x: (i % 80) * 1.25, y: Math.floor(i / 80) * 1.25 })), []);

  return (
    <SectionWrapper className="bg-background py-20 md:py-28" variants={flipLeft}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Our Global Footprint" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <motion.div variants={scaleIn} className="mt-10 overflow-hidden rounded-2xl border border-border bg-card p-4 dark:border-border dark:bg-card">
          <svg viewBox="0 0 100 55" className="h-[320px] w-full">
            {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="0.14" className="fill-muted-foreground/20 dark:fill-muted-foreground/20" />)}
            {zones.map((z) => (
              <g key={z.city}><circle cx={z.x} cy={z.y} r="2.2" className="fill-primary" /><circle cx={z.x} cy={z.y} r="3.8" className="fill-primary/30 animate-ping" /><text x={z.x} y={z.y + 5} textAnchor="middle" className="fill-foreground text-[2.2px] font-medium">{z.city}</text></g>
            ))}
          </svg>
        </motion.div>
        <motion.div variants={staggerContainer} className="mt-8 grid gap-4 md:grid-cols-3">
          {zones.map((z) => <motion.div key={z.city} variants={scaleIn} className="rounded-xl border border-border bg-card p-4 text-center dark:border-border dark:bg-card"><p className="font-heading text-lg text-foreground dark:text-foreground">{z.city}</p><p className="text-sm text-muted-foreground dark:text-muted-foreground">{z.label}</p><p className="mt-2 font-mono text-xl text-primary dark:text-primary">{now.toLocaleTimeString("en-US", { hour12: true, timeZone: z.tz })}</p></motion.div>)}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
