"use client";

import { motion, type Variants } from "motion/react";
import { useScrollAnimation } from "@/lib/use-scroll-animation";

export function SectionWrapper({
  children,
  className,
  id,
  variants,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variants?: Variants;
}) {
  const { ref, inView } = useScrollAnimation("-60px");

  return (
    <section id={id} ref={ref} className={className}>
      <motion.div
        variants={variants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ perspective: "1200px" }}
      >
        {children}
      </motion.div>
    </section>
  );
}
