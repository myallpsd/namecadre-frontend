"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Globe2, Share2 } from "lucide-react";
import { useIsMobile } from "@/lib/use-is-mobile";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { staggerContainer, zoomDepth } from "@/lib/motion-variants";

const team = [
  ["AC", "Alex Chen", "CEO & Co-Founder"],
  ["SK", "Sarah Kim", "CTO"],
  ["MW", "Marcus Webb", "Head of Infrastructure"],
  ["PP", "Priya Patel", "Head of Support"],
  ["JL", "Jordan Lee", "Lead DevOps Engineer"],
  ["ET", "Emma Torres", "Product Designer"],
  ["RO", "Rayan Osei", "Security Lead"],
  ["NV", "Nina Volkov", "Growth & Marketing"],
] as const;

export default function AboutTeam() {
  const isMobile = useIsMobile();
  return (
    <SectionWrapper id="about-team" className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="The People Behind the Platform" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <p className="mt-4 text-center text-lg text-muted-foreground dark:text-muted-foreground">A small team with an outsized impact.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {team.map(([initials, name, role]) => (
            <motion.article
              key={name}
              variants={zoomDepth}
              whileHover={!isMobile ? { rotateY: 4, rotateX: -3, scale: 1.03 } : {}}
              className="rounded-2xl border border-border bg-card p-6 dark:border-border dark:bg-card"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-primary/20 text-xl font-bold text-primary">{initials}</div>
              <h3 className="mt-4 font-heading text-xl font-semibold text-foreground dark:text-foreground">{name}</h3>
              <p className="mt-1 text-sm text-muted-foreground dark:text-muted-foreground">{role}</p>
              <div className="mt-5 flex gap-3">
                <Link href="#" className="rounded-lg border border-border p-2 text-muted-foreground dark:border-border dark:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"><Globe2 className="h-4 w-4" /></Link>
                <Link href="#" className="rounded-lg border border-border p-2 text-muted-foreground dark:border-border dark:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"><Share2 className="h-4 w-4" /></Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
