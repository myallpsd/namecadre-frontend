"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { AIImage } from "@/lib/ai-image";
import { Reveal } from "@/components/email/Reveal";

const comparison = [
  ["Storage", "10GB each", "25GB each", "50GB each"],
  ["Mailboxes", "5", "25", "Unlimited"],
  ["Spam Filter", "yes", "yes", "yes"],
  ["Webmail", "yes", "yes", "yes"],
  ["Mobile App", "yes", "yes", "yes"],
  ["2FA", "-", "yes", "yes"],
  ["Priority Support", "-", "yes", "yes"],
  ["Uptime SLA", "-", "-", "yes"],
] as const;

export function EmailComparison() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h2 className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Why Choose Us</h2>
        </Reveal>
        <Reveal className="mt-10">
          <AIImage src="/images/email/comparison-team.png" prompt="business team comparing email hosting plans on a large screen in a modern office, natural light, photorealistic, wide angle" />
        </Reveal>
        <div className="mt-10 overflow-x-auto rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)]">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-[var(--hv-brand-soft)] text-[var(--hv-landing-heading)]">
              <tr>{["Feature", "Starter", "Business", "Enterprise"].map((h) => <th key={h} className="p-5 font-heading text-lg">{h}</th>)}</tr>
            </thead>
            <tbody>
              {comparison.map((row, i) => (
                <motion.tr key={row[0]} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="border-t border-[var(--hv-landing-border)]">
                  {row.map((cell, c) => (
                    <td key={c} className="p-5 text-[var(--hv-landing-muted)]">
                      {cell === "yes" ? <Check className="h-5 w-5 text-emerald-500" /> : cell === "-" ? <span className="text-slate-400">—</span> : <span className={c === 0 ? "font-bold text-[var(--hv-landing-heading)]" : ""}>{cell}</span>}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
