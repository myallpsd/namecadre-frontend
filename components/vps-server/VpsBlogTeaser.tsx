"use client";
import Link from "next/link";
import { Newspaper } from "lucide-react";
import { card, shell, Reveal } from "./shared";

export function VpsBlogTeaser() {
  const posts = [["Security", "How to Harden Your VPS in 10 Minutes", "A practical first-pass checklist for new servers."], ["Performance", "NVMe vs SSD VPS: Which Should You Choose?", "Match storage to workload before you overpay."], ["Tutorial", "Deploy a Docker App on VPS in 5 Steps", "From SSH to running containers without ceremony."]] as const;
  return <section className="py-24"><div className={shell}><Reveal className="text-center"><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Learn From Our Dev Blog</h2></Reveal><div className="mt-10 grid gap-5 md:grid-cols-3">{posts.map(([cat, title, excerpt], i) => <Reveal key={title} delay={i * 0.08}><article className={`${card} h-full hover:-translate-y-1 hover:border-sky-400/60`}><Newspaper className="h-8 w-8 text-[var(--hv-brand)]" /><span className="mt-5 inline-flex rounded-full bg-orange-500/10 px-3 py-1 text-xs font-black text-orange-500">{cat}</span><h3 className="mt-4 font-heading text-xl font-bold text-[var(--vps-heading)]">{title}</h3><p className="mt-3 text-sm text-[var(--vps-muted)]">{excerpt}</p><Link href="#" className="mt-5 inline-flex font-bold text-[var(--hv-brand)]">Read More</Link></article></Reveal>)}</div></div></section>;
}

