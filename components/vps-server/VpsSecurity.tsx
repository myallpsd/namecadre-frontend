"use client";
import { Shield } from "lucide-react";
import { fadeLeft, fadeRight } from "@/lib/motion-variants";
import { shell, Reveal, VpsAIImage } from "./shared";

export function VpsSecurity() {
  const items = ["DDoS Protection up to 1Tbps", "Automated Daily Snapshots", "Private Networking", "Firewall Manager", "Two-Factor Auth", "ISO 27001 Compliant"];
  return <section className="py-24"><div className={`${shell} grid items-center gap-12 lg:grid-cols-2`}><Reveal variant={fadeLeft}><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Fortified by Default</h2><p className="mt-5 text-lg text-[var(--vps-muted)]">Security controls are available from the first boot, not bolted on after launch.</p><ul className="mt-8 space-y-4">{items.map((item) => <li key={item} className="flex gap-3 font-bold text-[var(--vps-heading)]"><Shield className="h-5 w-5 text-emerald-500" />{item}</li>)}</ul></Reveal><Reveal variant={fadeRight}><VpsAIImage src="/images/vps-server/security-shield.png" aspect="vertical" prompt="cybersecurity shield protecting server rack, glowing blue firewall barrier, dark background, digital particles, 3D render, cinematic, ultra detailed" /></Reveal></div></section>;
}

