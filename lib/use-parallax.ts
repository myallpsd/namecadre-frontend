"use client";

import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "motion/react";

export function useParallax(speed = 0.15): {
  ref: React.RefObject<HTMLDivElement | null>;
  y: MotionValue<string>;
} {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `-${speed * 100}%`]);
  return { ref, y };
}
