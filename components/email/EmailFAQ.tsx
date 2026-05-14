"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { fadeUp } from "@/lib/motion-variants";
import { Reveal } from "@/components/email/Reveal";
import { SectionWrapper } from "@/components/SectionWrapper";

const faqs = [
  ["What is email hosting?", "Email hosting gives your business professional mailboxes on your own domain, with storage, security, webmail, and client access managed on dedicated mail infrastructure."],
  ["Can I use my own domain name?", "Yes. You can connect an existing domain or register one with NameCadre, then point MX records to activate mail delivery."],
  ["How do I access my email?", "Use webmail in any browser, or connect through IMAP, POP3, and SMTP from apps like Apple Mail, Outlook, Thunderbird, iOS, and Android."],
  ["Is there a spam filter?", "Every plan includes spam and virus filtering. Business and Enterprise add stronger controls for high-volume teams."],
  ["Can I migrate from Gmail/Outlook?", "Yes. Our migration team can move existing mailboxes, folders, and aliases with minimal downtime."],
  ["What happens if I exceed my storage?", "You will receive storage alerts before limits are reached. You can archive old mail, add storage, or upgrade plans."],
  ["Do you offer a free trial?", "Yes. You can start with a trial mailbox and upgrade when your domain and team are ready."],
] as const;

export function EmailFAQ() {
  const [open, setOpen] = useState(0);

  return (
    <SectionWrapper className="bg-[var(--hv-brand-soft)] px-4 py-24 sm:px-6 lg:px-8" variants={fadeUp}>
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Frequently Asked Questions</h2>
      </Reveal>
      <Reveal className="mx-auto mt-12 max-w-4xl">
        <div className="space-y-3">
          {faqs.map(([q, a], i) => (
            <div key={q} className="rounded-2xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)]">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-heading text-lg font-bold text-[var(--hv-landing-heading)]">
                {q}<ChevronDown className={`h-5 w-5 transition ${open === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i ? (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                    <p className="px-5 pb-5 leading-7 text-[var(--hv-landing-muted)]">{a}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Reveal>
    </SectionWrapper>
  );
}
