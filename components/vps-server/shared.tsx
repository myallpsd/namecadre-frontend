"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, type Variants } from "motion/react";
import { AIImage } from "@/lib/ai-image";
import { fadeUp } from "@/lib/motion-variants";
import { designContract } from "@/lib/design-contract";

export const shell = designContract.container;
export const sectionSoft = "bg-[var(--vps-section-soft)]";
export const card =
  "rounded-3xl border border-[var(--vps-card-border)] bg-[var(--vps-card-bg)] p-6 shadow-[0_18px_48px_rgba(2,6,23,0.10)] transition";

export function VpsAIImage({
  prompt,
  src,
  aspect = "horizontal",
  className,
}: {
  prompt: string;
  src: string;
  aspect?: "horizontal" | "vertical" | "square";
  className?: string;
}) {
  return <AIImage prompt={prompt} src={src} aspect={aspect} className={`bg-sky-500/10 ${className ?? ""}`} />;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = fadeUp,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: Variants;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      variants={variant}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Counter({
  target,
  suffix = "",
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 120;
    const id = window.setInterval(() => {
      frame += 1;
      const eased = 1 - Math.pow(1 - frame / total, 3);
      setValue(target * Math.min(eased, 1));
      if (frame >= total) window.clearInterval(id);
    }, 16);
    return () => window.clearInterval(id);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {value.toLocaleString(undefined, { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}
