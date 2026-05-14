"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { defaultViewport, fadeUpVariants } from "@/lib/animations";

type FaqItem = { q: string; a: string };

const faqs: FaqItem[] = [
  { q: "Can I migrate my existing website?", a: "Yes, free migration service on all plans. Our team handles everything." },
  { q: "Do you offer a money-back guarantee?", a: "30-day full refund, no questions asked." },
  { q: "What control panel do you use?", a: "We use hPanel (our custom panel) + optional cPanel on higher tiers." },
  { q: "Is there a free domain included?", a: "Yes, one free domain for life on Business plans and above." },
  { q: "What's the difference between shared and cloud hosting?", a: "Shared splits resources; cloud gives dedicated, scalable compute." },
  { q: "Do you support Node.js / Python apps?", a: "Yes. SSH access + custom runtime support on all plans above Starter." },
  { q: "How are backups handled?", a: "Automated daily backups retained for 30 days, restorable in one click." },
  { q: "Can I upgrade my plan later?", a: "Instantly. Upgrades are prorated and zero-downtime." },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-4xl font-bold text-[var(--wh-text)] md:text-5xl">
            Questions? <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">We&apos;ve got answers.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.q}
                variants={fadeUpVariants}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                className="rounded-2xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-5 backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 text-left text-[var(--wh-text)]"
                >
                  <span className="font-semibold">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 text-sm leading-relaxed text-[var(--wh-muted)]">{faq.a}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
