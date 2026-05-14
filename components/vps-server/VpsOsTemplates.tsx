"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { sectionSoft, shell, card, Reveal } from "./shared";

export function VpsOsTemplates() {
  const [tab, setTab] = useState<"Linux" | "Windows" | "App Stacks">("Linux");
  const items = tab === "Linux" ? ["Ubuntu", "Debian", "AlmaLinux", "CentOS", "Rocky", "Arch"] : tab === "Windows" ? ["Windows Server 2019", "Windows Server 2022"] : ["LAMP", "LEMP", "WordPress", "Node.js", "Docker", "K3s", "Minecraft", "CS2"];
  return <section className={`${sectionSoft} py-24`}><div className={shell}><Reveal className="text-center"><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Launch Any Stack Instantly</h2><div className="mt-8 inline-flex rounded-2xl border border-[var(--vps-card-border)] bg-[var(--vps-panel-bg)] p-2">{["Linux", "Windows", "App Stacks"].map((x) => <button key={x} onClick={() => setTab(x as typeof tab)} className={`rounded-xl px-4 py-2 font-bold ${tab === x ? "bg-[var(--hv-brand)] text-white" : "text-[var(--vps-heading)]"}`}>{x}</button>)}</div></Reveal><AnimatePresence mode="wait"><motion.div key={tab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map((item) => <div key={item} className={card}><div className="mb-4 h-10 w-10 rounded-full bg-gradient-to-br from-sky-400 to-orange-400" /><h3 className="font-heading text-lg font-bold text-[var(--vps-heading)]">{item}</h3><p className="mt-2 text-sm text-[var(--vps-muted)]">Template ready in under 60 seconds.</p></div>)}</motion.div></AnimatePresence></div></section>;
}

