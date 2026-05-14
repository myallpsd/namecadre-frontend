"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, Loader2 } from "lucide-react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeUp, scaleIn } from "@/lib/motion-variants";

export default function ContactNewsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setState("error");
    setState("loading");
    await new Promise((r) => setTimeout(r, 1200));
    setState("success");
  }
  return (
    <SectionWrapper className="bg-muted/40 py-20 dark:bg-muted/20 md:py-28" variants={scaleIn}>
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedHeadline text="Stay in the Loop" className="font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
        <p className="mt-4 text-muted-foreground dark:text-muted-foreground">Get product updates, hosting tips, and exclusive deals. No spam, ever. Unsubscribe anytime.</p>
        <AnimatePresence mode="wait">
          {state === "success" ? <motion.div key="ok" variants={fadeUp} initial="hidden" animate="visible" className="mt-8 inline-flex items-center gap-2 rounded-xl border border-green-500/40 bg-green-500/10 px-4 py-3 text-green-700 dark:text-green-300"><CheckCircle className="h-5 w-5" />You're subscribed!</motion.div> : <motion.form key="f" onSubmit={onSubmit} variants={fadeUp} className="mt-8"><div className="flex flex-col gap-3 sm:flex-row"><input value={email} onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }} placeholder="Enter your email" className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-border dark:bg-background dark:text-foreground" /><button disabled={state === "loading"} className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-70 focus-visible:ring-2 focus-visible:ring-primary">{state === "loading" ? <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Loading</span> : "Subscribe"}</button></div>{state === "error" && <p className="mt-2 text-left text-xs text-red-600 dark:text-red-300">Invalid email</p>}</motion.form>}
        </AnimatePresence>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs"><span className="rounded-full border border-border bg-card px-3 py-1 dark:border-border dark:bg-card">Weekly Tips</span><span className="rounded-full border border-border bg-card px-3 py-1 dark:border-border dark:bg-card">No Spam</span><span className="rounded-full border border-border bg-card px-3 py-1 dark:border-border dark:bg-card">Free Forever</span></div>
      </div>
    </SectionWrapper>
  );
}
