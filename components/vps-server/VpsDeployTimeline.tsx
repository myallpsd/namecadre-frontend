"use client";
import { sectionSoft, shell, card, Reveal } from "./shared";

export function VpsDeployTimeline() {
  const steps = [["Choose Plan", "0:00", "Select compute, RAM, and storage."], ["Pick OS & Location", "0:30", "Configure stack and region."], ["Set Root Password", "1:00", "Secure first access."], ["Server Provisioned", "1:30", "KVM initializes resources."], ["SSH In & Deploy", "3:00", "You are live."]] as const;
  return <section className={`${sectionSoft} py-24`}><div className={shell}><Reveal className="text-center"><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">From Signup to Running Server in 3 Minutes</h2></Reveal><div className="mt-12 grid gap-5 lg:grid-cols-5">{steps.map(([title, time, desc], i) => <Reveal key={title} delay={i * 0.07}><div className="relative"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hv-brand)] font-black text-white">{i + 1}</div><div className={card}><span className="text-sm font-black text-orange-500">{time}</span><h3 className="mt-2 font-heading text-lg font-bold text-[var(--vps-heading)]">{title}</h3><p className="mt-2 text-sm text-[var(--vps-muted)]">{desc}</p></div></div></Reveal>)}</div></div></section>;
}

