"use client";

import { motion } from "framer-motion";
import { Clock, Globe, Headphones, Server, Shield, Zap } from "lucide-react";
import { defaultViewport, fadeUpVariants } from "@/lib/animations";

type TrustItem = { icon: React.ComponentType<{ className?: string }>; number: string; label: string };

const items: TrustItem[] = [
  { icon: Server, number: "2M+", label: "Active Websites" },
  { icon: Zap, number: "99.9%", label: "Uptime SLA" },
  { icon: Shield, number: "Free", label: "SSL Certificates" },
  { icon: Headphones, number: "24/7", label: "Expert Support" },
  { icon: Globe, number: "100+", label: "Data Centers" },
  { icon: Clock, number: "<1s", label: "Avg Load Time" },
];

export default function TrustBar() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--wh-border)] bg-[var(--wh-card)] backdrop-blur-md">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  custom={idx}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={defaultViewport}
                  className="flex flex-col items-center gap-1 px-8 py-6 text-center"
                >
                  <Icon className="h-5 w-5 text-blue-400" />
                  <p className="text-3xl font-bold text-[var(--wh-text)]">{item.number}</p>
                  <p className="text-sm text-[var(--wh-muted)]">{item.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
