"use client";
import PricingSection from "@/components/hostvibe/pricing/pricing-section";
import { Reveal } from "./shared";

export function VpsPricing() {
  return <section id="pricing" className="py-8"><Reveal className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8"><p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--hv-brand)]">VPS pricing</p><h2 className="mt-3 font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Plans from $4.99/mo with the Hostvibe pricing system.</h2><p className="mt-4 text-lg text-[var(--vps-muted)]">The shared pricing component is filtered to the existing VPS tab to preserve the homepage pricing template.</p></Reveal><PricingSection allowedTabIds={["vps"]} /></section>;
}

