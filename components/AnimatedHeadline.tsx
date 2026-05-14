"use client";

import { motion } from "motion/react";
import { wordReveal, staggerContainer } from "@/lib/motion-variants";

export function AnimatedHeadline({
  text,
  className = "",
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      <motion.span className="inline-flex flex-wrap gap-x-[0.25em]" variants={staggerContainer}>
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden">
            <motion.span className="inline-block" variants={wordReveal}>
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
