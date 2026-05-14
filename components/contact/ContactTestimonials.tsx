"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeUp, staggerContainer, zoomDepth } from "@/lib/motion-variants";

const testimonials = [
  ["Their live chat resolved my server issue in under 10 minutes. I was expecting hours.", "Lisa M.", "E-commerce Store Owner"],
  ["Switched from another host because of downtime. namecadre has had zero issues in 18 months.", "Carlos F.", "SaaS Founder"],
  ["The support team knows their stuff. Real engineers, not script readers.", "Aisha T.", "Lead Developer"],
];

export default function ContactTestimonials() {
  const { ref, y } = useParallax(0.14);
  return (
    <SectionWrapper className="bg-background py-20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Don't Take Our Word for It" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <motion.div ref={ref} style={{ y }} variants={zoomDepth} className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl">
          <AIImage src="/images/contact/contact-testimonials.png" prompt="split screen showing a happy customer on one side and a friendly support agent on the other side on video call, warm tones, professional, photorealistic, 8K" />
        </motion.div>
        <motion.div variants={staggerContainer} className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map(([quote, name, role]) => <motion.div key={name} variants={fadeUp} whileHover={{ rotateX: 2, rotateY: -2, y: -4 }} className="rounded-xl border border-border bg-card p-6 dark:border-border dark:bg-card"><div className="mb-3 flex gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div><p className="text-sm leading-7 text-muted-foreground dark:text-muted-foreground">“{quote}”</p><p className="mt-4 font-heading text-foreground dark:text-foreground">{name}</p><p className="text-xs text-muted-foreground dark:text-muted-foreground">{role}</p></motion.div>)}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
