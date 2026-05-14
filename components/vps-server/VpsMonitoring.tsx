"use client";
import { Monitor } from "lucide-react";
import { shell, card, Reveal } from "./shared";

export function VpsMonitoring() {
  const points = "0,90 35,75 70,82 105,48 140,58 175,30 210,45 245,26 280,34 315,18 350,28 385,12";
  return <section className="py-24"><div className={`${shell} grid items-center gap-10 lg:grid-cols-2`}><Reveal><h2 className="font-heading text-4xl font-black text-[var(--vps-heading)] md:text-5xl">Full Visibility Into Your Server</h2><ul className="mt-8 space-y-4">{["CPU/RAM/Disk graphs", "Uptime alerts", "Bandwidth meter", "Log viewer", "Email/SMS alerts", "API access"].map((x) => <li key={x} className="flex gap-3 font-bold text-[var(--vps-heading)]"><Monitor className="h-5 w-5 text-sky-500" />{x}</li>)}</ul></Reveal><Reveal><div className={`${card} text-[var(--vps-heading)]`}><div className="grid gap-3 sm:grid-cols-3">{[["CPU", "12%"], ["RAM", "3.2GB"], ["Disk", "42GB"]].map(([k, v]) => <div key={k} className="rounded-2xl bg-sky-500/10 p-4"><p className="text-sm text-[var(--vps-muted)]">{k}</p><p className="mt-1 font-heading text-2xl font-black">{v}</p></div>)}</div><svg viewBox="0 0 400 120" className="mt-8 h-40 w-full"><polyline points={points} fill="none" stroke="rgb(56 189 248)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M0 110 H400" stroke="currentColor" className="text-[var(--vps-card-border)]" /></svg></div></Reveal></div></section>;
}

