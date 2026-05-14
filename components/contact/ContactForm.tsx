"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, Clock3, Loader2, Lock, MessageCircle, ShieldCheck } from "lucide-react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeUp, scaleIn, staggerContainer } from "@/lib/motion-variants";

type FormState = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "phone" | "message" | "privacy", string>>;

export default function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "General Inquiry", message: "", privacy: false });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!form.name.trim()) next.name = "This field is required";
    if (!form.email.trim()) next.email = "This field is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Please enter a valid email address";
    if (!form.message.trim()) next.message = "This field is required";
    if (!form.privacy) next.privacy = "Please accept the privacy policy";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("loading");
    await new Promise((r) => setTimeout(r, 2000));
    setStatus(Math.random() < 0.9 ? "success" : "error");
  }

  const field = "w-full rounded-lg border bg-background px-4 py-3 text-foreground dark:border-border dark:bg-background dark:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  return (
    <SectionWrapper id="contact-form" className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={staggerContainer}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedHeadline text="Send Us a Message" className="text-center font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <p className="mt-4 text-center text-lg text-muted-foreground dark:text-muted-foreground">Fill in the form below and we'll get back to you faster than our servers load.</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <motion.aside variants={scaleIn} className="rounded-3xl border border-border bg-card p-6 dark:border-border dark:bg-card lg:col-span-4 lg:sticky lg:top-24 lg:h-fit">
            <h3 className="font-heading text-2xl text-foreground dark:text-foreground">Before You Submit</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground dark:text-muted-foreground">
              <li className="inline-flex items-start gap-2"><MessageCircle className="mt-0.5 h-4 w-4 text-primary" /> Include domain/server details.</li>
              <li className="inline-flex items-start gap-2"><Clock3 className="mt-0.5 h-4 w-4 text-primary" /> Urgent issues get fast-tracked automatically.</li>
              <li className="inline-flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 text-primary" /> Messages are encrypted in transit.</li>
            </ul>
          </motion.aside>

          <motion.div variants={fadeUp} className="rounded-3xl border border-border bg-card p-8 shadow-sm dark:border-border dark:bg-card md:p-12 lg:col-span-8">
            <AnimatePresence>
              {status === "error" && (
                <motion.div variants={fadeUp} initial="hidden" animate="visible" exit="hidden" className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:border-red-400/50 dark:bg-red-400/10 dark:text-red-300">
                  Something went wrong. Please try again.
                </motion.div>
              )}
            </AnimatePresence>
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div key="s" variants={scaleIn} initial="hidden" animate="visible" className="text-center">
                  <CheckCircle className="mx-auto h-16 w-16 text-green-600 dark:text-green-400" />
                  <h3 className="mt-4 font-heading text-3xl text-foreground dark:text-foreground">Message Sent!</h3>
                  <p className="mt-2 text-muted-foreground dark:text-muted-foreground">We'll get back to you within 2 hours.</p>
                  <button onClick={() => setStatus("idle")} className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary">Send Another Message</button>
                </motion.div>
              ) : (
                <motion.form key="f" onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">{input("Full Name", "name")}{input("Email Address", "email", "email")}</div>
                  <div className="grid gap-5 md:grid-cols-2">{input("Phone Number", "phone", "tel")}
                    <div><label className="mb-2 block text-sm font-medium text-foreground dark:text-foreground">Subject</label><select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={field}><option>General Inquiry</option><option>Technical Support</option><option>Billing</option><option>Partnership</option><option>Press</option></select></div>
                  </div>
                  <div><label className="mb-2 block text-sm font-medium text-foreground dark:text-foreground">Message</label><textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} ${errors.message ? "border-red-500 dark:border-red-400" : "border-border"}`} />{err("message")}</div>
                  <div><label className="flex items-start gap-3 text-sm text-foreground dark:text-foreground"><input type="checkbox" checked={form.privacy} onChange={(e) => setForm({ ...form, privacy: e.target.checked })} className="mt-1 h-4 w-4 rounded border-border text-primary focus-visible:ring-2 focus-visible:ring-primary" />I agree to the Privacy Policy</label>{err("privacy")}</div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} disabled={status === "loading"} className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-70 focus-visible:ring-2 focus-visible:ring-primary">{status === "loading" ? <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Sending…</span> : "Send Message"}</motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground dark:text-muted-foreground"><span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" />SSL Encrypted</span><span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-primary" />Privacy Protected</span><span className="inline-flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />GDPR Compliant</span></div>
      </div>
    </SectionWrapper>
  );

  function input(label: string, key: "name" | "email" | "phone", type = "text") {
    return <div><label className="mb-2 block text-sm font-medium text-foreground dark:text-foreground">{label}</label><input type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={`${field} ${errors[key] ? "border-red-500 dark:border-red-400" : "border-border"}`} />{err(key)}</div>;
  }

  function err(key: keyof Errors) {
    return <AnimatePresence>{errors[key] ? <motion.p variants={fadeUp} initial="hidden" animate="visible" exit="hidden" className="mt-1 text-xs text-red-600 dark:text-red-300">{errors[key]}</motion.p> : null}</AnimatePresence>;
  }
}
