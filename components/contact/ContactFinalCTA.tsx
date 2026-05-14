"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { staggerContainer, zoomDepth } from "@/lib/motion-variants";

export default function ContactFinalCTA() {
  const { ref, y } = useParallax(0.35);
  return (
    <SectionWrapper className="relative overflow-hidden py-20 md:py-28" variants={staggerContainer}>
      <div ref={ref} className="absolute inset-0 z-0"><motion.div style={{ y }} variants={zoomDepth} className="h-full w-full"><AIImage src="/images/contact/contact-final-cta.png" className="h-full w-full rounded-none" prompt="aerial view of a modern city at night with glowing data center lights visible among city blocks, cinematic, ultra wide, photorealistic, 8K, dramatic" /></motion.div></div>
      <div className="absolute inset-0 z-10 bg-background/82 dark:bg-background/88" />
      <div className="relative z-20 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedHeadline text="Ready to Get Started?" className="font-heading text-4xl font-black text-foreground dark:text-foreground md:text-5xl" />
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground dark:text-muted-foreground">Open a ticket, start a chat, or just say hello. We're always here.</p>
        <motion.div variants={staggerContainer} className="mt-8 flex flex-wrap justify-center gap-3"><Link href="#contact-form" className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary">Start a Conversation</Link><Link href="/pricing" className="rounded-xl border border-border bg-background px-6 py-3 font-semibold text-foreground dark:border-border dark:bg-background dark:text-foreground focus-visible:ring-2 focus-visible:ring-primary">Browse Our Plans</Link></motion.div>
        <p className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground dark:text-muted-foreground"><span>✓ Free Setup</span><span>✓ 30-Day Guarantee</span><span>✓ Cancel Anytime</span></p>
      </div>
    </SectionWrapper>
  );
}
