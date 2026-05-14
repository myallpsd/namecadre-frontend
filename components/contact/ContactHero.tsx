"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Clock3, Headphones, ShieldCheck } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeRight, flipUp, staggerContainer } from "@/lib/motion-variants";

export default function ContactHero() {
  const { ref, y } = useParallax(0.18);

  return (
    <SectionWrapper
      id="contact-hero"
      className="bg-primary/5 py-20 dark:bg-primary/10 md:py-28"
      variants={staggerContainer}
    >
      <div className="mx-auto grid min-h-[66vh] max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div variants={staggerContainer} className="lg:col-span-7">
          <motion.p variants={flipUp} className="text-xs font-semibold uppercase tracking-[0.24em] text-primary dark:text-primary">
            Get in Touch
          </motion.p>
          <AnimatedHeadline
            as="h1"
            text="We're Here. Let's Talk."
            className="mt-4 font-heading text-5xl font-black leading-tight text-foreground dark:text-foreground md:text-6xl lg:text-7xl"
          />
          <motion.p variants={flipUp} className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground dark:text-muted-foreground md:text-xl">
            Need support, sales guidance, or a technical answer? Tell us what you need and a real human will respond fast.
          </motion.p>

          <motion.div variants={flipUp} className="mt-8 grid gap-3 sm:grid-cols-3">
            <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground dark:border-border dark:bg-card dark:text-foreground">
              <Clock3 className="h-4 w-4 text-primary" /> &lt; 2hr Response
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground dark:border-border dark:bg-card dark:text-foreground">
              <Headphones className="h-4 w-4 text-primary" /> 24/7 Available
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground dark:border-border dark:bg-card dark:text-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" /> Real Humans Only
            </span>
          </motion.div>

          <motion.div variants={flipUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="#contact-form" className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary">
              Send us a message
            </Link>
            <Link href="#contact-channels" className="rounded-xl border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground dark:border-border dark:bg-background dark:text-foreground focus-visible:ring-2 focus-visible:ring-primary">
              Explore channels
            </Link>
          </motion.div>
        </motion.div>

        <motion.div ref={ref} variants={fadeRight} style={{ y }} className="relative lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-sm dark:border-border dark:bg-card">
            <AIImage
              aspect="horizontal"
              src="/images/contact/contact-hero.png"
              prompt="friendly customer support team in a bright modern office with headsets, smiling and focused on screens, diverse team, warm light, photorealistic, 8K, editorial"
            />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
