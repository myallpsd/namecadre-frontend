"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeUp, staggerContainer, flipUp } from "@/lib/motion-variants";

const services = ["Web Hosting", "VPS Servers", "Email Hosting", "DNS Network", "Control Panel"];

export default function ContactLiveStatus() {
  const [incident] = useState(Math.random() < 0.1);
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(t); }, []);

  return (
    <SectionWrapper className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={flipUp}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Current System Status" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <div className="mx-auto mt-6 inline-flex rounded-full bg-green-500/15 px-4 py-2 text-sm font-semibold text-green-700 dark:text-green-300">{incident ? "Investigating" : "All Systems Operational"}</div>
        <motion.div variants={staggerContainer} className="mt-8 space-y-4">
          {services.map((name) => <motion.div key={name} variants={fadeUp} className="rounded-xl border border-border bg-card p-4 dark:border-border dark:bg-card"><div className="flex items-center justify-between"><p className="font-heading text-sm text-foreground dark:text-foreground">{name}</p><span className="inline-flex items-center gap-2 text-xs text-green-700 dark:text-green-300"><span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />Operational</span></div><div className="mt-3 grid grid-cols-30 gap-1">{Array.from({ length: 90 }).map((_, i) => <span key={i} className="h-1.5 rounded-full bg-green-500/80" />)}</div></motion.div>)}
        </motion.div>
        <p className="mt-6 text-sm text-muted-foreground dark:text-muted-foreground">Last updated: {now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })} · <a href="#" className="text-primary focus-visible:ring-2 focus-visible:ring-primary">View full status page →</a></p>
      </div>
    </SectionWrapper>
  );
}
