"use client";

import Link from "next/link";
import { Check, Cpu, HardDrive, Zap } from "lucide-react";
import { fadeLeft, fadeUp } from "@/lib/motion-variants";
import { card, Reveal, shell, VpsAIImage } from "./shared";

export function VpsPlanTypes() {
  const plans = [
    [HardDrive, "SSD VPS", ["Balanced compute", "Daily workloads", "Budget friendly"]],
    [Zap, "NVMe VPS", ["High IOPS", "Databases", "Ecommerce"]],
    [Cpu, "GPU VPS", ["AI/ML jobs", "Rendering", "Parallel compute"]],
  ] as const;
  return (
    <section className="py-24">
      <div className={`${shell} grid items-center gap-12 lg:grid-cols-[380px_1fr]`}>
        <Reveal variant={fadeLeft}>
          <VpsAIImage src="/images/vps-server/plan-types.png" aspect="vertical" prompt="three server types SSD NVMe GPU lined up in modern data center, blue and orange glowing labels, dramatic lighting, photorealistic, wide angle" />
        </Reveal>
        <div>
          <Reveal>
            <h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Choose the VPS profile that matches the workload.</h2>
            <p className="mt-4 text-lg text-[var(--vps-muted)]">Start small, scale vertically, or move into GPU-ready infrastructure when your application needs more parallel power.</p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {plans.map(([Icon, title, specs], i) => (
              <Reveal key={title} delay={i * 0.08} variant={fadeUp}>
                <article className={`${card} h-full hover:-translate-y-1 hover:border-sky-400/60`}>
                  <Icon className="h-10 w-10 text-[var(--hv-brand)]" />
                  <h3 className="mt-5 font-heading text-xl font-bold text-[var(--vps-heading)]">{title}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--vps-muted)]">
                    {specs.map((s) => (
                      <li key={s} className="flex gap-2"><Check className="h-4 w-4 text-emerald-500" />{s}</li>
                    ))}
                  </ul>
                  <Link href="#pricing" className="mt-6 inline-flex items-center gap-2 font-bold text-[var(--hv-brand)]">Learn More</Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

