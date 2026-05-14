"use client";
import { Star } from "lucide-react";
import { card, Reveal, shell } from "./shared";

export function VpsTestimonials() {
  const t = [["RK", "We moved build runners and internal tools to NameCadre VPS. Provisioning is fast and performance stays predictable.", "Rina K.", "CTO at SaaS startup"], ["MO", "Root access, snapshots, and network stability are exactly what our automation stack needed.", "Mateo O.", "DevOps Engineer"], ["JL", "Our game servers hold latency better during weekend spikes. The value is easy to defend.", "Jon L.", "Game server operator"]] as const;
  return <section className="py-24"><div className={shell}><Reveal className="text-center"><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Operators trust the stack.</h2></Reveal><div className="mt-12 grid gap-5 md:grid-cols-3">{t.map(([initials, quote, name, role], i) => <Reveal key={name} delay={i * 0.08}><article className={`${card} h-full`}><div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hv-brand)] font-black text-white">{initials}</span><div>{Array.from({ length: 5 }).map((_, s) => <Star key={s} className="inline h-4 w-4 fill-orange-400 text-orange-400" />)}</div></div><p className="mt-6 leading-8 text-[var(--vps-muted)]">“{quote}”</p><p className="mt-6 font-heading font-bold text-[var(--vps-heading)]">{name}</p><p className="text-sm text-[var(--vps-muted)]">{role}</p></article></Reveal>)}</div></div></section>;
}

