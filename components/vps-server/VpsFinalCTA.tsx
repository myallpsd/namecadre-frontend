"use client";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { scaleIn } from "@/lib/motion-variants";
import { Reveal, VpsAIImage } from "./shared";

export function VpsFinalCTA() {
  return <section className="relative overflow-hidden px-4 py-28 text-[var(--vps-heading)] sm:px-6 lg:px-8"><VpsAIImage src="/images/vps-server/final-cta-server-room.png" prompt="epic wide angle shot of server room with rows of glowing blue server racks, cinematic, 4K, dramatic lighting" className="absolute inset-0 h-full rounded-none" /><div className="absolute inset-0 bg-[var(--vps-cta-overlay)]" /><Reveal variant={scaleIn} className="relative mx-auto max-w-4xl text-center"><LockKeyhole className="mx-auto mb-5 h-10 w-10 text-orange-500" /><h2 className="font-heading text-4xl font-black md:text-6xl">Your Cloud Server Ready in 60 Seconds — From $4.99/mo</h2><p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[var(--vps-text)]">Launch isolated compute with root access, KVM reliability, and Hostvibe-grade support.</p><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><Link href="#pricing" className="rounded-2xl bg-orange-500 px-7 py-4 font-bold text-white">Deploy Your VPS Now</Link><Link href="/contact" className="rounded-2xl border border-[var(--vps-card-border)] bg-[var(--vps-panel-bg)] px-7 py-4 font-bold text-[var(--vps-heading)]">Talk to an Expert</Link></div><p className="mt-5 text-sm font-bold text-foreground/80">99.99% uptime SLA included</p></Reveal></section>;
}
