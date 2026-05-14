"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { defaultViewport } from "@/lib/animations";

export default function CtaBanner() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.6 }}
          className="grid overflow-hidden rounded-3xl border border-[var(--wh-border)] bg-[var(--wh-surface-strong)] lg:grid-cols-2"
        >
          <div className="order-2 p-7 sm:p-10 lg:order-1 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">Ready to launch</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-[var(--wh-text)] sm:text-4xl">
              Move your next site with confidence
            </h2>
            <p className="mt-4 max-w-lg text-[var(--wh-soft)]">
              Free migration support, transparent pricing, and infrastructure built to scale as traffic grows.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#pricing" className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-[var(--wh-text)] transition hover:bg-blue-500">
                Start now
              </a>
              <a
                href="#"
                className="rounded-xl border border-[var(--wh-border-strong)] px-6 py-3 font-semibold text-[var(--wh-text)] transition hover:bg-[var(--wh-hover)]"
              >
                Talk to sales
              </a>
            </div>
            <p className="mt-5 text-sm text-[var(--wh-muted)]">No credit card required. Cancel anytime.</p>
          </div>

          <div className="order-1 border-b border-[var(--wh-border)] p-2 lg:order-2 lg:border-b-0 lg:border-l">
            <Image
              src="/images/web-hosting/cta-launch.png"
              alt="Launch-ready hosting workspace"
              width={1200}
              height={900}
              className="h-full max-h-[420px] w-full rounded-2xl object-cover lg:max-h-none"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
