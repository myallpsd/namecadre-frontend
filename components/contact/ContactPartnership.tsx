"use client";

import { Mail, Network, Repeat, Users } from "lucide-react";
import { motion } from "motion/react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { flipLeft, flipRight } from "@/lib/motion-variants";

export default function ContactPartnership() {
  const items = [
    [Repeat, "Reseller Program", "earn up to 30% recurring commission"],
    [Users, "Agency Partner", "white-label hosting solutions"],
    [Network, "Technology Partner", "API + integration opportunities"],
  ] as const;

  return (
    <SectionWrapper className="bg-primary/5 py-20 dark:bg-primary/10 md:py-28" variants={flipLeft}>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div variants={flipLeft}>
          <AnimatedHeadline text="Looking to Partner With Us?" className="font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
          <p className="mt-4 text-muted-foreground dark:text-muted-foreground">We work with agencies, resellers, and technology partners worldwide.</p>
          <div className="mt-6 space-y-3">{items.map(([Icon, title, text]) => <p key={title} className="inline-flex items-center gap-3 text-sm text-foreground dark:text-foreground"><Icon className="h-4 w-4 text-primary" />{title} — <span className="text-muted-foreground dark:text-muted-foreground">{text}</span></p>)}</div>
          <button className="mt-6 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary">Apply to Partner Program</button>
        </motion.div>
        <motion.div variants={flipRight} className="rounded-2xl border border-border bg-card p-8 dark:border-border dark:bg-card">
          <p className="text-sm font-semibold text-primary dark:text-primary">Partnership Contact</p>
          <p className="mt-3 inline-flex items-center gap-2 text-foreground dark:text-foreground"><Mail className="h-4 w-4 text-primary" />partnerships@namecadre.com</p>
          <span className="mt-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/15">We respond within 48 hours</span>
          <p className="mt-4 text-sm text-muted-foreground dark:text-muted-foreground">What to include in your email:</p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground dark:text-muted-foreground"><li>Your company name and website</li><li>Type of partnership you're interested in</li><li>Monthly traffic or client base size</li><li>How you found us</li></ul>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
