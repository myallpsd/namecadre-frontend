"use client";
import { motion } from "motion/react";
import { Terminal } from "lucide-react";
import { fadeLeft, fadeRight, fadeUp } from "@/lib/motion-variants";
import { card, Reveal, shell, VpsAIImage } from "./shared";

export function VpsControl() {
  const os = ["Ubuntu", "Debian", "CentOS", "AlmaLinux", "Rocky Linux", "Windows Server"];
  const panels = ["cPanel", "Plesk", "DirectAdmin", "Webmin", "Custom"];
  const features = ["One-click OS reinstall", "KVM hypervisor", "Full root SSH", "ISO mount", "VNC console"];
  return <section className="py-24"><div className={shell}><Reveal className="mx-auto max-w-3xl text-center"><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Deploy Your Stack in Seconds</h2><p className="mt-4 text-lg text-[var(--vps-muted)]">Pick an image, mount an ISO, or start clean from a control panel built for fast server administration.</p></Reveal><div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.05fr]"><Reveal variant={fadeLeft}><div className={card}><p className="font-heading text-xl font-bold text-[var(--vps-heading)]">Operating systems</p><div className="mt-5 flex flex-wrap gap-3">{os.map((x, i) => <motion.span key={x} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="rounded-full border border-[var(--vps-card-border)] px-4 py-2 font-bold text-[var(--vps-heading)]">{x}</motion.span>)}</div><p className="mt-8 font-heading text-xl font-bold text-[var(--vps-heading)]">Control panels</p><div className="mt-5 flex flex-wrap gap-3">{panels.map((x) => <span key={x} className="rounded-full bg-sky-500/10 px-4 py-2 font-bold text-[var(--hv-brand)]">{x}</span>)}</div><ul className="mt-8 grid gap-3 sm:grid-cols-2">{features.map((f) => <li key={f} className="flex gap-2 text-sm font-bold text-[var(--vps-muted)]"><Terminal className="h-4 w-4 text-emerald-500" />{f}</li>)}</ul></div></Reveal><Reveal variant={fadeRight}><VpsAIImage src="/images/vps-server/control-terminal.png" prompt="Linux terminal on dark screen with glowing green CLI commands, SSH session to remote server, professional developer environment, photorealistic" /></Reveal></div></div></section>;
}

