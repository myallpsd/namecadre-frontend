"use client";

import { motion } from "framer-motion";
import { containerVariants, defaultViewport, fadeUpVariants } from "@/lib/animations";

const techStack = [
  "WordPress", "Laravel", "Next.js", "React",
  "Node.js", "Python", "PHP", "Ruby on Rails",
  "MySQL", "MongoDB", "Redis", "PostgreSQL",
];

export default function TechStackSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-4xl font-bold text-[var(--wh-text)] md:text-5xl">
            Works with your <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">favorite stack</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--wh-muted)]">
            One-click installs for the most popular platforms and frameworks.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={tech}
              variants={fadeUpVariants}
              custom={index}
              className="cursor-default rounded-xl border border-[var(--wh-border)] bg-[var(--wh-card)] px-6 py-3 text-center font-mono text-sm font-medium text-[var(--wh-soft)] transition-all duration-200 hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400"
            >
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
