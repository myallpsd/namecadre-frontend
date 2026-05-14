"use client";

import { motion } from "framer-motion";
import { defaultViewport, fadeUpVariants } from "@/lib/animations";

type Row = { feature: string; us: string; hostinger: string; godaddy: string };

const rows: Row[] = [
  { feature: "NVMe SSD Storage", us: "✅", hostinger: "✅", godaddy: "❌" },
  { feature: "Free SSL", us: "✅", hostinger: "✅", godaddy: "❌ (paid add-on)" },
  { feature: "LiteSpeed Server", us: "✅", hostinger: "✅", godaddy: "❌" },
  { feature: "Free Daily Backups", us: "✅", hostinger: "❌ (paid)", godaddy: "❌" },
  { feature: "Free CDN", us: "✅", hostinger: "❌", godaddy: "❌" },
  { feature: "24/7 Live Chat", us: "✅", hostinger: "✅", godaddy: "✅" },
  { feature: "1-Click Git Deploy", us: "✅", hostinger: "❌", godaddy: "❌" },
  { feature: "Price from", us: "$2.99/mo", hostinger: "$2.99/mo", godaddy: "$5.99/mo" },
];

export default function ComparisonTable() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-4xl font-bold text-[var(--wh-text)] md:text-5xl">
            Why developers <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">choose us</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--wh-muted)]">We compared ourselves to the competition. Spoiler: we win.</p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[var(--wh-border)] bg-[var(--wh-card)] backdrop-blur-md">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b border-[var(--wh-border)]">
                <th className="px-5 py-4 text-sm uppercase tracking-wide text-[var(--wh-muted)]">Feature</th>
                <th className="bg-blue-600 px-5 py-4 text-sm font-semibold text-[var(--wh-text)]">Us</th>
                <th className="px-5 py-4 text-sm uppercase tracking-wide text-[var(--wh-muted)]">Hostinger</th>
                <th className="px-5 py-4 text-sm uppercase tracking-wide text-[var(--wh-muted)]">GoDaddy</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <motion.tr
                  key={row.feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={defaultViewport}
                  transition={{ delay: idx * 0.06, duration: 0.4 }}
                  className="border-b border-[var(--wh-border)] last:border-b-0"
                >
                  <td className="px-5 py-4 text-[var(--wh-text)]">{row.feature}</td>
                  <td className="px-5 py-4">
                    <span className={row.us === "✅" ? "text-green-400" : "text-[var(--wh-text)]"}>{row.us}</span>
                  </td>
                  <td className="px-5 py-4 text-[var(--wh-soft)]">
                    <span className={row.hostinger.includes("❌") ? "text-red-400/70" : row.hostinger === "✅" ? "text-green-400" : ""}>{row.hostinger}</span>
                  </td>
                  <td className="px-5 py-4 text-[var(--wh-soft)]">
                    <span className={row.godaddy.includes("❌") ? "text-red-400/70" : row.godaddy === "✅" ? "text-green-400" : ""}>{row.godaddy}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
