"use client";

import { motion } from "motion/react";
import { Building2, MapPin } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { useParallax } from "@/lib/use-parallax";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeUp, staggerContainer, zoomDepth } from "@/lib/motion-variants";

const offices = [
  ["Headquarters — New York, USA", "123 Tech Avenue, Suite 800, New York, NY 10001"],
  ["Europe Hub — London, UK", "45 Digital Square, London EC1A 1BB, United Kingdom"],
  ["Asia Pacific — Singapore", "78 Marina Bay Drive, #12-01, Singapore 018982"],
];

export default function ContactOffices() {
  const { ref, y } = useParallax(0.1);
  return (
    <SectionWrapper className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Find Us Around the World" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <motion.div ref={ref} style={{ y }} variants={zoomDepth} className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl">
          <AIImage src="/images/contact/contact-offices.png" prompt="modern corporate headquarters building exterior at dusk with glass walls reflecting city lights, professional architecture, wide angle, photorealistic, 8K" />
        </motion.div>
        <motion.div variants={staggerContainer} className="mt-10 grid gap-6 md:grid-cols-3">
          {offices.map(([title, address]) => (
            <motion.div key={title} variants={fadeUp} whileHover={{ rotateX: 2, rotateY: -2, y: -4 }} className="rounded-xl border border-border bg-card p-6 shadow-sm hover:border-primary dark:border-border dark:bg-card">
              <Building2 className="h-6 w-6 text-primary dark:text-primary" />
              <h3 className="mt-3 font-heading text-lg text-foreground dark:text-foreground">{title}</h3>
              <p className="mt-2 inline-flex items-start gap-2 text-sm text-muted-foreground dark:text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4 text-primary" />{address}</p>
              <a href="#" className="mt-4 inline-block text-sm font-semibold text-primary dark:text-primary focus-visible:ring-2 focus-visible:ring-primary">Get Directions →</a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
