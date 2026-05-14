"use client";

import { motion } from "motion/react";
import { useScrollAnimation } from "@/lib/use-scroll-animation";

export function SectionDivider() {
  const { ref, inView } = useScrollAnimation("-20px");

  return (
    <div ref={ref} className="w-full overflow-hidden">
      <motion.div
        className="h-px bg-border"
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: inView ? 1 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
