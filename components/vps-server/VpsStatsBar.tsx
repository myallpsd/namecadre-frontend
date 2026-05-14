"use client";

import { Reveal, Counter } from "./shared";

export function VpsStatsBar() {
  const stats = [
    { n: 50000, s: "+", l: "Servers deployed" },
    { n: 99.99, s: "%", l: "Uptime SLA", d: 2 },
    { n: 1, s: " Gbps", l: "Port speed" },
    { n: 15, s: "", l: "Global locations" },
  ];
  return (
    <section className="bg-[var(--vps-inverted-bg)] px-4 py-12 text-[var(--vps-inverted-text)]">
      <Reveal>
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((x) => (
            <div key={x.l} className="rounded-3xl border border-[var(--vps-card-border)] bg-[var(--vps-card-bg)] p-6 text-center shadow-[0_18px_48px_rgba(2,6,23,0.08)]">
              <p className="font-heading text-4xl font-black text-[var(--hv-brand)]">
                <Counter target={x.n} suffix={x.s} decimals={x.d ?? 0} />
              </p>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-[var(--vps-muted)]">{x.l}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

