"use client";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { fadeLeft, fadeRight } from "@/lib/motion-variants";
import { sectionSoft, shell, Reveal, VpsAIImage } from "./shared";

export function VpsPerformance() {
  const specs = ["AMD EPYC CPUs", "DDR5 RAM", "NVMe Gen4 Storage", "Dedicated vCPU Cores", "Isolated Network"];
  return <section className={`${sectionSoft} py-24`}><div className={`${shell} grid items-center gap-12 lg:grid-cols-2`}><Reveal variant={fadeLeft}><VpsAIImage src="/images/vps-server/performance-benchmark.png" prompt="server performance benchmark visualization on dark monitor, AMD EPYC CPU close-up, blue data charts, cinematic studio lighting, photorealistic" /></Reveal><Reveal variant={fadeRight}><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Raw Power. Zero Throttling.</h2><p className="mt-5 text-lg leading-8 text-[var(--vps-muted)]">Every VPS is tuned for predictable throughput: fast disk, isolated compute, and network capacity that does not collapse under traffic spikes.</p><ul className="mt-8 grid gap-3 sm:grid-cols-2">{specs.map((s) => <li key={s} className="flex items-center gap-3 rounded-2xl bg-[var(--vps-panel-bg)] p-4 font-bold text-[var(--vps-heading)]"><CheckCircle2 className="h-5 w-5 text-emerald-500" />{s}</li>)}</ul><Link href="#pricing" className="mt-8 inline-flex rounded-2xl bg-orange-500 px-7 py-4 font-black text-white transition hover:bg-orange-600">Benchmark Your Plan</Link></Reveal></div></section>;
}

