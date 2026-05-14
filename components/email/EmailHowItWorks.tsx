"use client";

import { AIImage } from "@/lib/ai-image";
import { Reveal } from "@/components/email/Reveal";

export function EmailHowItWorks() {
  const steps = ["Choose a Plan", "Register Domain", "Configure MX Records", "Start Sending"];

  return (
    <section className="bg-[var(--hv-brand-soft)] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h2 className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Live in four clean steps.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step} delay={i * 0.08}>
              <div className="rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface)] p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hv-brand)] font-black text-white">{i + 1}</span>
                <h3 className="mt-5 font-heading text-lg font-bold text-[var(--hv-landing-heading)]">{step}</h3>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <AIImage src="/images/email/how-it-works-setup.png" prompt="step by step email setup process on computer screen, clean UI mockup, professional, flat design illustration style, light background" />
        </Reveal>
      </div>
    </section>
  );
}
