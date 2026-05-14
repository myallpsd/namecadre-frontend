"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Reveal, shell, card } from "./shared";
import { useState } from "react";

export function VpsResourceCalculator() {
  const [cpu, setCpu] = useState(2), [ram, setRam] = useState(4), [storage, setStorage] = useState(75);
  const price = Math.round((cpu * 3.2 + ram * 1.1 + storage * 0.05) * 100) / 100;
  const plan = cpu <= 2 && ram <= 4 ? "Starter" : cpu <= 8 && ram <= 16 ? "Pro" : "Business";
  return <section className="py-24"><div className={`${shell} grid gap-8 lg:grid-cols-[0.8fr_1.2fr]`}><Reveal><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Not Sure What You Need? Build Your Plan</h2><p className="mt-4 text-lg text-[var(--vps-muted)]">Tune resources and get an immediate recommendation.</p></Reveal><Reveal><div className={card}>{[["vCPU", cpu, 1, 16, setCpu], ["RAM GB", ram, 1, 64, setRam], ["Storage GB", storage, 25, 500, setStorage]].map(([label, value, min, max, setter]) => <label key={label as string} className="mb-6 block"><span className="flex justify-between font-bold text-[var(--vps-heading)]"><span>{label as string}</span><span>{value as number}</span></span><input className="mt-3 w-full accent-[var(--hv-brand)]" type="range" min={min as number} max={max as number} value={value as number} onChange={(e) => (setter as (n: number) => void)(Number(e.target.value))} /></label>)}<div className="mt-8 rounded-3xl bg-sky-500/10 p-6"><p className="text-sm font-black uppercase tracking-[0.16em] text-[var(--hv-brand)]">Recommended Plan</p><p className="mt-2 font-heading text-4xl font-black text-[var(--vps-heading)]">{plan}</p><motion.p key={price} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-2 text-2xl font-black text-orange-500">~${price}/mo</motion.p><Link href="#pricing" className="mt-5 inline-flex rounded-2xl bg-[var(--hv-brand)] px-6 py-3 font-bold text-white">Get This Plan</Link></div></div></Reveal></div></section>;
}

