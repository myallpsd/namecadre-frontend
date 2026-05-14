"use client";

import { motion } from "motion/react";
import { CalendarDays, Globe2, Rocket, Server, Sparkles, Users2 } from "lucide-react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipLeft, flipRight, staggerContainer } from "@/lib/motion-variants";

const items = [
  ["2018", "Founded", "Started with 3 servers and a vision", CalendarDays],
  ["2019", "1,000 Customers", "First major growth milestone", Users2],
  ["2020", "5 Data Centers", "Expanded to Europe and Asia", Globe2],
  ["2021", "10,000 Customers", "Launched VPS and email products", Server],
  ["2023", "50,000 Customers", "Industry-leading uptime record set", Rocket],
  ["2025", "AI-Powered Infra", "Next generation hosting launched", Sparkles],
] as const;

export default function AboutTimeline() {
  return (
    <SectionWrapper className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Six Years of Building" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <div className="relative mt-12">
          <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} className="absolute left-3 top-0 h-full w-px origin-top bg-border md:left-1/2" />
          <div className="space-y-6">
            {items.map(([year, title, desc, Icon], i) => (
              <motion.div key={year + title} variants={i % 2 === 0 ? flipLeft : flipRight} className={`relative pl-10 md:pl-0 ${i % 2 === 0 ? "md:pr-[52%]" : "md:pl-[52%]"}`}>
                <span className="absolute left-0 top-3 h-6 w-6 rounded-full border-2 border-primary bg-background md:left-1/2 md:-translate-x-1/2" />
                <article className="rounded-2xl border border-border bg-card p-6 dark:border-border dark:bg-card">
                  <div className="inline-flex rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{year}</div>
                  <div className="mt-4 flex items-center gap-2"><Icon className="h-4 w-4 text-primary" /><h3 className="font-heading text-xl font-semibold text-foreground dark:text-foreground">{title}</h3></div>
                  <p className="mt-2 text-muted-foreground dark:text-muted-foreground">{desc}</p>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
