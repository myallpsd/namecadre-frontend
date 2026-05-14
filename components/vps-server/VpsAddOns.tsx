"use client";
import { Cloud, Layers, Network, Plus, Server } from "lucide-react";
import { useState } from "react";
import { card, sectionSoft, shell, Reveal } from "./shared";

export function VpsAddOns() {
  const addons = [[Cloud, "Extra Backups", 5, "More restore points for production."], [Server, "cPanel License", 18, "Managed panel for hosting clients."], [Layers, "Managed Services", 49, "Let experts patch and optimize."], [Network, "Private Network", 7, "Connect servers internally."]] as const;
  const [selected, setSelected] = useState<string[]>([]);
  const total = addons.filter(([, name]) => selected.includes(name)).reduce((sum, [, , price]) => sum + price, 0);
  return <section className={`${sectionSoft} py-24`}><div className={shell}><Reveal className="text-center"><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Supercharge Your VPS</h2></Reveal><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{addons.map(([Icon, name, price, desc]) => { const on = selected.includes(name); return <Reveal key={name}><button onClick={() => setSelected(on ? selected.filter((x) => x !== name) : [...selected, name])} className={`${card} w-full text-left ${on ? "border-orange-400 ring-2 ring-orange-400/30" : ""}`}><Icon className="h-9 w-9 text-orange-500" /><h3 className="mt-4 font-heading text-xl font-bold text-[var(--vps-heading)]">{name}</h3><p className="mt-2 text-sm text-[var(--vps-muted)]">{desc}</p><p className="mt-4 font-black text-orange-500">+${price}/mo</p><span className="mt-4 inline-flex items-center gap-2 font-bold text-[var(--hv-brand)]">{on ? "Selected" : "Add"}<Plus className="h-4 w-4" /></span></button></Reveal>; })}</div><Reveal className="mt-8 text-center"><p className="font-heading text-2xl font-black text-[var(--vps-heading)]">Selected add-ons: ${total}/mo</p></Reveal></div></section>;
}

