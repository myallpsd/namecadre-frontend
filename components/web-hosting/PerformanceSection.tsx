"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { defaultViewport } from "@/lib/animations";

const stats = [
  { label: "Median TTFB", value: "42ms" },
  { label: "P95 Load Time", value: "0.9s" },
  { label: "Uptime Window", value: "99.99%" },
];

export default function PerformanceSection() {
  const [requests, setRequests] = useState(0);

  useEffect(() => {
    let frame = 0;
    const target = 1840;
    const id = setInterval(() => {
      frame += 1;
      setRequests(Math.min(target, Math.floor((target * frame) / 40)));
      if (frame >= 40) {
        clearInterval(id);
      }
    }, 24);

    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Live Performance</p>
            <h2 className="mt-3 font-heading text-4xl font-bold text-[var(--wh-text)] md:text-5xl">Real metrics, not marketing claims</h2>
            <p className="mt-4 text-lg text-[var(--wh-muted)]">
              Operational analytics stay visible so your team can spot trends before users notice anything.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((item) => (
              <article key={item.label} className="rounded-2xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-4">
                <p className="text-xs uppercase tracking-wide text-[var(--wh-soft)]">{item.label}</p>
                <p className="mt-2 text-2xl font-bold text-[var(--wh-text)]">{item.value}</p>
              </article>
            ))}
          </div>

          <article className="rounded-2xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-5">
            <p className="text-sm text-[var(--wh-soft)]">Traffic throughput</p>
            <p className="mt-2 text-3xl font-bold text-[var(--wh-text)]">{requests.toLocaleString()} req/sec</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--wh-border)]">
              <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "88%" }}
                viewport={defaultViewport}
                transition={{ duration: 0.9 }}
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
              />
            </div>
          </article>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          <div className="overflow-hidden rounded-3xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-2">
            <Image
              src="/images/web-hosting/performance-analytics.png"
              alt="Performance analytics dashboard"
              width={1200}
              height={840}
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-3xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-2">
            <Image
              src="/images/web-hosting/usecase-hub.png"
              alt="Use case monitoring hub"
              width={1200}
              height={840}
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
