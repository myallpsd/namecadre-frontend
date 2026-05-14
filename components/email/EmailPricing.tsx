"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/email/Reveal";

const pricingPlans = [
  { name: "Starter", monthly: 2.99, yearly: 2.39, badge: "", features: ["5 mailboxes", "10GB storage each", "Webmail access", "SSL/TLS encryption"] },
  { name: "Business", monthly: 7.99, yearly: 6.39, badge: "POPULAR", featured: true, features: ["25 mailboxes", "25GB storage each", "Priority support", "Advanced spam control"] },
  { name: "Enterprise", monthly: 19.99, yearly: 15.99, badge: "SLA", features: ["Unlimited mailboxes", "50GB storage each", "Dedicated IP", "99.9% uptime SLA"] },
] as const;

export function EmailPricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="hvx-pricing-section bg-[var(--hv-pricing-bg)] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="hvx-landing-heading font-heading text-4xl font-black md:text-5xl">Email hosting plans that scale cleanly.</h2>
          <p className="hvx-landing-muted mt-4 text-lg">Use the same Hostvibe pricing rhythm with email-specific limits.</p>
          <div className="mt-8 inline-flex rounded-2xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface)] p-2">
            <button className={`rounded-xl px-5 py-2 font-bold ${!yearly ? "bg-[var(--hv-brand)] text-white" : "text-[var(--hv-landing-heading)]"}`} onClick={() => setYearly(false)}>Monthly</button>
            <button className={`rounded-xl px-5 py-2 font-bold ${yearly ? "bg-[var(--hv-brand)] text-white" : "text-[var(--hv-landing-heading)]"}`} onClick={() => setYearly(true)}>Yearly <span className="ml-1 text-amber-500">Save 20%</span></button>
          </div>
        </Reveal>
        <div className="pricing-three-row mt-12 grid gap-5 md:grid-cols-3">
          {pricingPlans.map((plan, i) => {
            const dark = "featured" in plan && plan.featured === true;
            const price = yearly ? plan.yearly : plan.monthly;

            return (
              <Reveal key={plan.name} delay={i * 0.08}>
                <article className={`pricing-three-card relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 shadow-[0_18px_48px_rgba(2,6,23,0.12)] ${dark ? "border-[var(--hv-brand-border)] bg-[var(--hv-brand-700)] text-white" : "hvx-landing-card-strong border-slate-200/90 text-slate-900"}`}>
                  {plan.badge ? <span className={`mb-4 inline-flex w-fit rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${dark ? "bg-white/15 text-white" : "hvx-brand-bg"}`}>{plan.badge}</span> : <span className="mb-4 h-6" />}
                  <h3 className={`text-2xl font-extrabold tracking-tight ${dark ? "text-white" : "text-slate-900"}`}>{plan.name}</h3>
                  <p className={`mt-3 text-4xl font-black ${dark ? "text-white" : "text-[var(--hv-brand)]"}`}>${price.toFixed(2)}<span className="text-base font-bold">/mo</span></p>
                  {yearly ? <p className={`mt-1 text-sm font-medium ${dark ? "text-slate-200" : "text-slate-500"}`}>Billed yearly</p> : null}
                  <Link className={`pricing-three-cta mt-5 inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-bold transition ${dark ? "bg-white text-[var(--hv-brand)] hover:bg-[var(--hv-brand-100)]" : "bg-[var(--hv-brand)] text-white hover:bg-[var(--hv-brand-600)]"}`} href="#email-cta">Get Started</Link>
                  <hr className={`pricing-three-divider my-5 border-dashed ${dark ? "border-white/30" : "border-slate-200"}`} />
                  <ul className="mb-5 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5"><Check className={`mt-1 h-4 w-4 ${dark ? "text-white" : "text-[var(--hv-brand)]"}`} /><span className={`text-sm leading-6 ${dark ? "text-slate-100" : "text-slate-700"}`}>{feature}</span></li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
