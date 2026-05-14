"use client";

import { motion } from "framer-motion";
import { defaultViewport, fadeUpVariants } from "@/lib/animations";

type Plan = { name: string; price: string; tagline: string; feature: string; featured?: boolean };

const plans: Plan[] = [
  { name: "Startup", price: "$2.99/mo", tagline: "Perfect for launching your first site", feature: "1 Website, 50GB NVMe" },
  { name: "Pro", price: "$5.99/mo", tagline: "Built for growing websites", feature: "Unlimited Websites, Free CDN", featured: true },
];

export default function HostingPlansTeaser() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              custom={index}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className={`rounded-2xl border p-6 backdrop-blur-md transition-all duration-300 ${plan.featured
                ? "scale-105 border-blue-500/60 bg-white/10 shadow-xl shadow-blue-500/20"
                : "border-[var(--wh-border)] bg-[var(--wh-card)]"
                }`}
            >
              {plan.featured ? (
                <span className="mb-4 inline-flex rounded-full border border-blue-400/40 bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300">
                  MOST POPULAR
                </span>
              ) : null}
              <h3 className="font-heading text-2xl font-bold text-[var(--wh-text)]">{plan.name}</h3>
              <p className="mt-2 text-3xl font-bold text-[var(--wh-text)]">{plan.price}</p>
              <p className="mt-2 text-sm text-[var(--wh-muted)]">{plan.tagline}</p>
              <p className="mt-4 text-sm font-semibold text-cyan-300">{plan.feature}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="#pricing"
            className="text-lg font-semibold text-blue-400 transition-colors duration-200 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            See Full Pricing & Compare Plans →
          </a>
        </div>
      </div>
    </section>
  );
}
