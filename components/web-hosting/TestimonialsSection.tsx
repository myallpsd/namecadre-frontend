"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, ShieldCheck } from "lucide-react";
import { containerVariants, defaultViewport, fadeUpVariants } from "@/lib/animations";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Sarah K.",
    role: "Freelance Designer",
    quote: "Migration was clean and fast. Client sites started scoring green on Core Web Vitals within days.",
  },
  {
    name: "Marcus T.",
    role: "SaaS Founder",
    quote: "We survived launch-week traffic with zero infra incidents. Support responded like an embedded SRE team.",
  },
  {
    name: "Priya M.",
    role: "Store Owner",
    quote: "Checkout abandonment dropped after moving here. Faster pages translated directly to more paid orders.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Customer Confidence</p>
          <h2 className="font-heading text-4xl font-bold text-[var(--wh-text)] md:text-5xl">Trusted by teams that run real workloads</h2>
          <p className="text-lg text-[var(--wh-muted)]">Consistent speed and support quality are why customers keep scaling with us.</p>

          <div className="overflow-hidden rounded-3xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-2">
            <Image
              src="/images/web-hosting/testimonial-trust.png"
              alt="Customer trust and reliability visual"
              width={1200}
              height={840}
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-3xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-2">
            <Image
              src="/images/web-hosting/migration-support.png"
              alt="Guided migration support workflow"
              width={1200}
              height={840}
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              variants={fadeUpVariants}
              custom={index}
              className="rounded-2xl border border-[var(--wh-border)] bg-[var(--wh-card)] p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-[var(--wh-text)]">{item.name}</p>
                  <p className="text-sm text-[var(--wh-muted)]">{item.role}</p>
                </div>
                <Quote className="h-5 w-5 text-cyan-300" />
              </div>
              <p className="mt-4 text-[var(--wh-soft)]">“{item.quote}”</p>
            </motion.article>
          ))}

          <article className="rounded-2xl border border-blue-500/30 bg-blue-500/10 p-5">
            <div className="flex items-center gap-2 text-blue-200">
              <ShieldCheck className="h-4 w-4" />
              <p className="text-sm font-semibold">30-day money-back guarantee with assisted migration</p>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
