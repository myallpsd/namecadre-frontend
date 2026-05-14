"use client";

import { Star } from "lucide-react";
import { motion } from "motion/react";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeLeft, fadeRight, staggerContainer } from "@/lib/motion-variants";

const scores = [
  ["Trustpilot", "4.9/5", "Excellent", "2,847 reviews"],
  ["G2", "4.8/5", "Leader", "1,203 reviews"],
  ["HostingAdvice", "9.8/10", "Top Pick", "892 reviews"],
  ["Google", "4.9/5", "Top Rated", "1,456 reviews"],
];

export default function ContactSocialProof() {
  const { ref, y } = useParallax(0.1);
  return (
    <SectionWrapper className="bg-background py-20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Join Our Community" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <motion.div variants={fadeLeft} className="space-y-4">{scores.map(([name, score, label, count]) => <div key={name} className="rounded-xl border border-border bg-card p-4 dark:border-border dark:bg-card"><p className="font-heading text-lg text-foreground dark:text-foreground">{name}</p><div className="mt-1 flex gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div><p className="mt-1 text-sm text-muted-foreground dark:text-muted-foreground">{score} — {label} — {count}</p></div>)}</motion.div>
          <motion.div ref={ref} variants={fadeRight} style={{ y }} className="relative overflow-hidden rounded-2xl"><AIImage src="/images/contact/contact-social-proof.png" aspect="vertical" prompt="smartphone screen showing 5-star app review with glowing stars, person holding phone in modern setting, warm light, close up, photorealistic, 8K" /></motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
