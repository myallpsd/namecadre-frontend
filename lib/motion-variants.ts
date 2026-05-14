import type { Variants } from "motion/react";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -56 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 56 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export const flipUp: Variants = {
  hidden: { opacity: 0, rotateX: 20, y: 42, scale: 0.95 },
  visible: { opacity: 1, rotateX: 0, y: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export const flipLeft: Variants = {
  hidden: { opacity: 0, rotateY: -18, x: -56, scale: 0.95 },
  visible: { opacity: 1, rotateY: 0, x: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export const flipRight: Variants = {
  hidden: { opacity: 0, rotateY: 18, x: 56, scale: 0.95 },
  visible: { opacity: 1, rotateY: 0, x: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export const tiltIn: Variants = {
  hidden: { opacity: 0, rotateX: 10, rotateZ: -2, y: 64, scale: 0.92 },
  visible: { opacity: 1, rotateX: 0, rotateZ: 0, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

export const zoomDepth: Variants = {
  hidden: { opacity: 0, scale: 1.12, z: -100 },
  visible: { opacity: 1, scale: 1, z: 0, transition: { duration: 0.85, ease: "easeOut" } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "110%", rotateX: 18 },
  visible: { opacity: 1, y: "0%", rotateX: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
