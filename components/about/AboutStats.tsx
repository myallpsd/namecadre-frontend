"use client";

import { useEffect, useState } from "react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipUp, staggerContainer } from "@/lib/motion-variants";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 2000;
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.floor(progress * to));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, to]);

  return <span ref={ref}>{value.toLocaleString()}{suffix}</span>;
}

export default function AboutStats() {
  const stats = [
    { n: 50000, s: "+", l: "Businesses Hosted" },
    { n: 99, s: ".99%", l: "Average Uptime" },
    { n: 15, s: "", l: "Global Data Centers" },
    { n: 24, s: "/7", l: "Support Hours" },
  ];

  return (
    <SectionWrapper className="bg-primary/5 py-20 dark:bg-primary/10 md:py-28" variants={staggerContainer}>
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((item) => (
          <motion.article key={item.l} variants={flipUp} className="rounded-2xl border border-border bg-card p-6 dark:border-border dark:bg-card">
            <div className="h-0.5 w-16 bg-primary" />
            <p className="mt-4 font-heading text-5xl font-black text-primary dark:text-primary"><Counter to={item.n} suffix={item.s} /></p>
            <p className="mt-2 text-sm font-medium text-muted-foreground dark:text-muted-foreground">{item.l}</p>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
