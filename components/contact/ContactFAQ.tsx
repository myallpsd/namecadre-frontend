"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeUp, staggerContainer, tiltIn } from "@/lib/motion-variants";

const faqs = [
  "How quickly do you respond to support tickets?",
  "Do you offer phone support on weekends?",
  "Can I request a callback instead of calling?",
  "What information should I include in my support request?",
  "Is there a community forum for self-service support?",
  "How do I report a billing issue?",
  "Can I escalate a ticket to senior technical support?",
  "Do you offer dedicated account managers?",
];

export default function ContactFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SectionWrapper className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={tiltIn}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Quick Answers" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <p className="mt-4 text-center text-muted-foreground dark:text-muted-foreground">The questions we get asked most often.</p>
        <motion.div variants={staggerContainer} className="mt-10 space-y-3">
          {faqs.map((q, i) => (
            <motion.div key={q} variants={fadeUp} className="rounded-xl border border-border bg-card dark:border-border dark:bg-card">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-3 p-5 text-left focus-visible:ring-2 focus-visible:ring-primary">
                <span className="font-heading text-lg text-foreground dark:text-foreground">{q}</span>
                <motion.span animate={{ rotate: open === i ? 180 : 0 }}><ChevronDown className="h-5 w-5 text-muted-foreground" /></motion.span>
              </button>
              <AnimatePresence>{open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 pb-5 text-sm leading-7 text-muted-foreground dark:text-muted-foreground">Our support team is built for fast and practical resolutions. Share your domain, issue details, and urgency so we can route your request immediately.</motion.p>}</AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
