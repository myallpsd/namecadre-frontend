"use client";
import { Cpu, Database, Gamepad2, GitBranch, Globe2, Shield } from "lucide-react";
import { scaleIn } from "@/lib/motion-variants";
import { card, sectionSoft, shell, Reveal } from "./shared";

export function VpsUseCases() {
  const data = [[Globe2, "Web Hosting", "Serve high-traffic sites with isolated resources."], [Gamepad2, "Game Servers", "Low-latency rooms for private communities."], [GitBranch, "CI/CD Pipelines", "Run builders, runners, and release tooling."], [Database, "Database Clusters", "Fast storage for transactional workloads."], [Cpu, "AI/ML Workloads", "Prototype inference and data processing jobs."], [Shield, "VPN & Proxy", "Private network exits and secure tunnels."]] as const;
  return <section className={`${sectionSoft} py-24`}><div className={shell}><Reveal className="text-center"><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">What Will You Build?</h2></Reveal><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{data.map(([Icon, title, desc], i) => <Reveal key={title} delay={i * 0.04} variant={scaleIn}><article className={`${card} h-full hover:-translate-y-1 hover:border-orange-400/60 hover:shadow-[0_20px_60px_rgba(249,115,22,0.18)]`}><Icon className="h-11 w-11 text-orange-500" /><h3 className="mt-5 font-heading text-xl font-bold text-[var(--vps-heading)]">{title}</h3><p className="mt-3 leading-7 text-[var(--vps-muted)]">{desc}</p></article></Reveal>)}</div></div></section>;
}

