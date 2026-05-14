"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView, type Variants } from "motion/react";
import {
  Check,
  ChevronDown,
  Cloud,
  Globe2,
  Laptop,
  RefreshCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wifi,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

function AIImage({ prompt, src, className, aspect = "horizontal" }: { prompt: string; src: string; className?: string; aspect?: "horizontal" | "vertical" | "square" }) {
  const dims = aspect === "vertical" ? "w-full aspect-[3/4]" : aspect === "square" ? "w-full aspect-square" : "w-full aspect-video";
  return (
    <div className={`${dims} rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center relative ${className ?? ""}`} data-ai-image-prompt={prompt}>
      <img src={src} alt={prompt} className="h-full w-full object-cover" loading="lazy" />
    </div>
  );
}

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };
const fadeLeft = { hidden: { opacity: 0, x: -36 }, show: { opacity: 1, x: 0 } };
const fadeRight = { hidden: { opacity: 0, x: 36 }, show: { opacity: 1, x: 0 } };

function Reveal({ children, className = "", delay = 0, variant = fadeUp }: { children: ReactNode; className?: string; delay?: number; variant?: Variants }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} variants={variant} initial="hidden" animate={inView ? "show" : "hidden"} transition={{ duration: 0.65, delay, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

const features = [
  [Globe2, "Custom Domain Email", "Build trust with addresses like you@yourdomain.com."],
  [Cloud, "50GB Mailbox", "Room for conversations, files, contracts, and archives."],
  [ShieldCheck, "Spam & Virus Protection", "Layered filtering keeps threats away from every inbox."],
  [Laptop, "Webmail Access", "Sign in from any browser with a clean, fast interface."],
  [Wifi, "IMAP/POP3/SMTP", "Use your favorite email client without vendor lock-in."],
  [Smartphone, "Mobile Sync", "Stay current across iOS, Android, desktop, and web."],
] as const;

const pricingPlans = [
  { name: "Starter", monthly: 2.99, yearly: 2.39, badge: "", features: ["5 mailboxes", "10GB storage each", "Webmail access", "SSL/TLS encryption"] },
  { name: "Business", monthly: 7.99, yearly: 6.39, badge: "POPULAR", featured: true, features: ["25 mailboxes", "25GB storage each", "Priority support", "Advanced spam control"] },
  { name: "Enterprise", monthly: 19.99, yearly: 15.99, badge: "SLA", features: ["Unlimited mailboxes", "50GB storage each", "Dedicated IP", "99.9% uptime SLA"] },
] as const;

const comparison = [
  ["Storage", "10GB each", "25GB each", "50GB each"],
  ["Mailboxes", "5", "25", "Unlimited"],
  ["Spam Filter", "yes", "yes", "yes"],
  ["Webmail", "yes", "yes", "yes"],
  ["Mobile App", "yes", "yes", "yes"],
  ["2FA", "-", "yes", "yes"],
  ["Priority Support", "-", "yes", "yes"],
  ["Uptime SLA", "-", "-", "yes"],
] as const;

const faqs = [
  ["What is email hosting?", "Email hosting gives your business professional mailboxes on your own domain, with storage, security, webmail, and client access managed on dedicated mail infrastructure."],
  ["Can I use my own domain name?", "Yes. You can connect an existing domain or register one with NameCadre, then point MX records to activate mail delivery."],
  ["How do I access my email?", "Use webmail in any browser, or connect through IMAP, POP3, and SMTP from apps like Apple Mail, Outlook, Thunderbird, iOS, and Android."],
  ["Is there a spam filter?", "Every plan includes spam and virus filtering. Business and Enterprise add stronger controls for high-volume teams."],
  ["Can I migrate from Gmail/Outlook?", "Yes. Our migration team can move existing mailboxes, folders, and aliases with minimal downtime."],
  ["What happens if I exceed my storage?", "You will receive storage alerts before limits are reached. You can archive old mail, add storage, or upgrade plans."],
  ["Do you offer a free trial?", "Yes. You can start with a trial mailbox and upgrade when your domain and team are ready."],
] as const;

export default function EmailPage() {
  return (
    <>
      <Header />
      <main className="hvx-email overflow-x-hidden bg-[var(--hv-landing-bg)] font-body text-[var(--hv-landing-text)]">
        <EmailHero />
        <EmailTrustBar />
        <EmailFeatures />
        <EmailHowItWorks />
        <EmailSecurity />
        <EmailPricing />
        <EmailComparison />
        <EmailTestimonials />
        <EmailMigration />
        <EmailFAQ />
        <EmailCTA />
      </main>
      <Footer />
    </>
  );
}

function EmailHero() {
  const words = "Professional Email Hosting Built for Serious Teams".split(" ");
  return (
    <section className="relative min-h-[90vh] overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(var(--hv-brand-rgb),0.18),transparent_32%),linear-gradient(135deg,var(--hv-landing-bg),var(--hv-brand-soft))]" />
      <div className="relative mx-auto grid min-h-[72vh] max-w-7xl items-center gap-12 lg:grid-cols-[0.94fr_1.06fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-5 inline-flex rounded-full border border-[var(--hv-brand-border)] bg-[var(--hv-brand-a12)] px-4 py-2 text-sm font-bold text-[var(--hv-brand)]">Business email with human support</motion.p>
          <h1 className="font-heading text-5xl font-black leading-[0.93] tracking-tight text-[var(--hv-landing-heading)] sm:text-6xl lg:text-7xl">
            {words.map((word, index) => <motion.span key={word + index} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.055, duration: 0.55, ease: "easeOut" }} className="mr-3 inline-block">{word}</motion.span>)}
          </h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.55 }} className="mt-7 max-w-2xl text-lg leading-8 text-[var(--hv-landing-muted)]">Secure branded inboxes, generous storage, migration help, and domain-ready delivery tools without enterprise complexity.</motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.58, duration: 0.55 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="#pricing" className="rounded-2xl bg-[var(--hv-brand)] px-7 py-4 text-center font-bold text-white shadow-[0_18px_42px_rgba(var(--hv-brand-rgb),0.32)] transition hover:bg-[var(--hv-brand-600)]">Get Started</Link>
            <Link href="#pricing" className="rounded-2xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface)] px-7 py-4 text-center font-bold text-[var(--hv-landing-heading)] transition hover:border-[var(--hv-brand-border)]">See Plans</Link>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, x: 64 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.28, duration: 0.8, ease: "easeOut" }} className="relative">
          <AIImage src="/images/email/hero-email-client.png" prompt="modern email client interface on laptop screen, clean inbox with blue accents, professional workspace, soft light, photorealistic" className="rounded-[2rem] shadow-[0_30px_90px_rgba(15,23,42,0.28)]" />
          <div className="absolute -left-4 top-6 rounded-2xl border border-emerald-300/40 bg-emerald-500 px-4 py-3 text-sm font-black text-white shadow-2xl">✓ 99.9% Uptime SLA</div>
        </motion.div>
      </div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }} className="absolute bottom-7 left-1/2 h-10 w-6 -translate-x-1/2 rounded-full border-2 border-[var(--hv-brand)]"><span className="mx-auto mt-2 block h-2 w-2 rounded-full bg-[var(--hv-brand)]" /></motion.div>
    </section>
  );
}

function EmailTrustBar() {
  return <Reveal><section className="border-y border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface)] px-4 py-8"><div className="mx-auto flex max-w-7xl flex-col items-center gap-6 lg:flex-row lg:justify-between"><p className="font-heading text-xl font-bold text-[var(--hv-landing-heading)]">Trusted by 12,000+ businesses</p><div className="grid grid-cols-5 gap-3 opacity-70">{Array.from({ length: 5 }).map((_, i) => <svg key={i} viewBox="0 0 120 36" className="h-8 w-20"><rect x="4" y="8" width="112" height="20" rx="8" fill="currentColor" className="text-[var(--hv-landing-muted)]" /></svg>)}</div><div className="flex items-center gap-1 text-amber-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}<span className="ml-2 text-sm font-bold text-[var(--hv-landing-heading)]">4.9/5</span></div></div></section></Reveal>;
}

function EmailFeatures() {
  return <section className="px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><Reveal className="mx-auto max-w-3xl text-center"><p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--hv-brand)]">Features</p><h2 className="mt-3 font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Everything your inbox needs to look professional.</h2><p className="mt-4 text-lg text-[var(--hv-landing-muted)]">Clean tools for day-one setup and long-term reliability.</p></Reveal><div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{features.map(([Icon, title, desc], i) => <Reveal key={title} delay={i * 0.05}><article className="h-full rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-6 shadow-[0_16px_44px_rgba(2,6,23,0.08)]"><Icon className="mb-5 h-9 w-9 text-[var(--hv-brand)]" /><h3 className="font-heading text-xl font-bold text-[var(--hv-landing-heading)]">{title}</h3><p className="mt-3 leading-7 text-[var(--hv-landing-muted)]">{desc}</p></article></Reveal>)}</div><Reveal variant={fadeRight}><AIImage src="/images/email/features-security-shield.png" aspect="vertical" prompt="email security shield glowing with blue light, digital protection concept, dark background, cinematic lighting, 3D render" className="h-full" /></Reveal></div></div></section>;
}

function EmailHowItWorks() {
  const steps = ["Choose a Plan", "Register Domain", "Configure MX Records", "Start Sending"];
  return <section className="bg-[var(--hv-brand-soft)] px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><Reveal className="text-center"><h2 className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Live in four clean steps.</h2></Reveal><div className="mt-12 grid gap-4 md:grid-cols-4">{steps.map((step, i) => <Reveal key={step} delay={i * 0.08}><div className="rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface)] p-6 text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hv-brand)] font-black text-white">{i + 1}</span><h3 className="mt-5 font-heading text-lg font-bold text-[var(--hv-landing-heading)]">{step}</h3></div></Reveal>)}</div><Reveal className="mt-10"><AIImage src="/images/email/how-it-works-setup.png" prompt="step by step email setup process on computer screen, clean UI mockup, professional, flat design illustration style, light background" /></Reveal></div></section>;
}

function EmailSecurity() {
  const items = ["SSL/TLS Encryption", "SPF/DKIM/DMARC", "2FA", "Anti-phishing", "Daily Backups"];
  return <section className="px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2"><Reveal variant={fadeLeft}><h2 className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Enterprise-grade Security for Every Inbox</h2><p className="mt-5 text-lg leading-8 text-[var(--hv-landing-muted)]">Protection is built into the mailbox, domain records, and access layer so small teams get serious controls from day one.</p><ul className="mt-8 space-y-4">{items.map((item) => <li key={item} className="flex items-center gap-3 font-bold text-[var(--hv-landing-heading)]"><Check className="h-5 w-5 text-emerald-500" />{item}</li>)}</ul><Link href="#pricing" className="mt-9 inline-flex rounded-2xl bg-[var(--hv-brand)] px-7 py-4 font-bold text-white">Secure My Inbox</Link></Reveal><Reveal variant={fadeRight}><AIImage src="/images/email/security-lock-envelope.png" aspect="vertical" prompt="cybersecurity email protection concept, lock icon with email envelope, dark blue tones, neon glow, digital art, 4K" /></Reveal></div></section>;
}

function EmailPricing() {
  const [yearly, setYearly] = useState(false);
  return <section id="pricing" className="hvx-pricing-section bg-[var(--hv-pricing-bg)] px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><Reveal className="mx-auto max-w-3xl text-center"><h2 className="hvx-landing-heading font-heading text-4xl font-black md:text-5xl">Email hosting plans that scale cleanly.</h2><p className="hvx-landing-muted mt-4 text-lg">Use the same Hostvibe pricing rhythm with email-specific limits.</p><div className="mt-8 inline-flex rounded-2xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface)] p-2"><button className={`rounded-xl px-5 py-2 font-bold ${!yearly ? "bg-[var(--hv-brand)] text-white" : "text-[var(--hv-landing-heading)]"}`} onClick={() => setYearly(false)}>Monthly</button><button className={`rounded-xl px-5 py-2 font-bold ${yearly ? "bg-[var(--hv-brand)] text-white" : "text-[var(--hv-landing-heading)]"}`} onClick={() => setYearly(true)}>Yearly <span className="ml-1 text-amber-500">Save 20%</span></button></div></Reveal><div className="pricing-three-row mt-12 grid gap-5 md:grid-cols-3">{pricingPlans.map((plan, i) => { const dark = "featured" in plan && plan.featured === true; const price = yearly ? plan.yearly : plan.monthly; return <Reveal key={plan.name} delay={i * 0.08}><article className={`pricing-three-card relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 shadow-[0_18px_48px_rgba(2,6,23,0.12)] ${dark ? "border-[var(--hv-brand-border)] bg-[var(--hv-brand-700)] text-white" : "hvx-landing-card-strong border-slate-200/90 text-slate-900"}`}>{plan.badge ? <span className={`mb-4 inline-flex w-fit rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${dark ? "bg-white/15 text-white" : "hvx-brand-bg"}`}>{plan.badge}</span> : <span className="mb-4 h-6" />}<h3 className={`text-2xl font-extrabold tracking-tight ${dark ? "text-white" : "text-slate-900"}`}>{plan.name}</h3><p className={`mt-3 text-4xl font-black ${dark ? "text-white" : "text-[var(--hv-brand)]"}`}>${price.toFixed(2)}<span className="text-base font-bold">/mo</span></p>{yearly ? <p className={`mt-1 text-sm font-medium ${dark ? "text-slate-200" : "text-slate-500"}`}>Billed yearly</p> : null}<Link className={`pricing-three-cta mt-5 inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-bold transition ${dark ? "bg-white text-[var(--hv-brand)] hover:bg-[var(--hv-brand-100)]" : "bg-[var(--hv-brand)] text-white hover:bg-[var(--hv-brand-600)]"}`} href="#email-cta">Get Started</Link><hr className={`pricing-three-divider my-5 border-dashed ${dark ? "border-white/30" : "border-slate-200"}`} /><ul className="mb-5 space-y-2.5">{plan.features.map((feature) => <li key={feature} className="flex items-start gap-2.5"><Check className={`mt-1 h-4 w-4 ${dark ? "text-white" : "text-[var(--hv-brand)]"}`} /><span className={`text-sm leading-6 ${dark ? "text-slate-100" : "text-slate-700"}`}>{feature}</span></li>)}</ul></article></Reveal>; })}</div></div></section>;
}

function EmailComparison() {
  return <section className="px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><Reveal className="text-center"><h2 className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Why Choose Us</h2></Reveal><Reveal className="mt-10"><AIImage src="/images/email/comparison-team.png" prompt="business team comparing email hosting plans on a large screen in a modern office, natural light, photorealistic, wide angle" /></Reveal><div className="mt-10 overflow-x-auto rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)]"><table className="w-full min-w-[720px] text-left"><thead className="bg-[var(--hv-brand-soft)] text-[var(--hv-landing-heading)]"><tr>{["Feature", "Starter", "Business", "Enterprise"].map((h) => <th key={h} className="p-5 font-heading text-lg">{h}</th>)}</tr></thead><tbody>{comparison.map((row, i) => <motion.tr key={row[0]} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="border-t border-[var(--hv-landing-border)]">{row.map((cell, c) => <td key={c} className="p-5 text-[var(--hv-landing-muted)]">{cell === "yes" ? <Check className="h-5 w-5 text-emerald-500" /> : cell === "-" ? <span className="text-slate-400">—</span> : <span className={c === 0 ? "font-bold text-[var(--hv-landing-heading)]" : ""}>{cell}</span>}</td>)}</motion.tr>)}</tbody></table></div></div></section>;
}

function EmailTestimonials() {
  const data = [["AR", "NameCadre made the switch painless. Our team kept Outlook, but the reliability improved immediately.", "Ari Rahman", "Northline Studio"], ["MS", "The migration team handled years of inbox history and aliases in one evening. Support was precise.", "Mira Shah", "LedgerPeak"], ["JD", "Deliverability and spam control are noticeably better than our old host. The pricing is easy to justify.", "Jon Doyle", "Fieldmark Labs"]];
  return <section className="bg-[var(--hv-brand-soft)] px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><Reveal className="text-center"><h2 className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Teams trust their inboxes to NameCadre.</h2></Reveal><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{data.map(([initials, quote, name, company], i) => <Reveal key={name} delay={i * 0.08}><article className="h-full rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-7"><div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hv-brand)] font-black text-white">{initials}</span><div>{Array.from({ length: 5 }).map((_, s) => <Star key={s} className="inline h-4 w-4 fill-amber-400 text-amber-400" />)}</div></div><p className="mt-6 leading-8 text-[var(--hv-landing-muted)]">“{quote}”</p><p className="mt-6 font-heading font-bold text-[var(--hv-landing-heading)]">{name}</p><p className="text-sm text-[var(--hv-landing-muted)]">{company}</p></article></Reveal>)}</div></div></section>;
}

function EmailMigration() {
  const benefits = ["Mailbox, alias, and folder migration", "MX and DNS guidance", "Zero-downtime cutover planning", "Post-migration deliverability checks"];
  return <section className="px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2"><Reveal variant={fadeLeft}><AIImage src="/images/email/migration-server-room.png" prompt="IT professional migrating email data, server room with glowing racks, cinematic blue and white tones, professional photography" /></Reveal><Reveal variant={fadeRight}><p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--hv-brand)]">Migration</p><h2 className="mt-3 font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Switch in Under 24 Hours — We Handle Everything</h2><ul className="mt-8 space-y-4">{benefits.map((item) => <li key={item} className="flex gap-3 text-[var(--hv-landing-heading)]"><RefreshCcw className="mt-1 h-5 w-5 text-[var(--hv-brand)]" /><span className="font-bold">{item}</span></li>)}</ul><Link href="#email-cta" className="mt-9 inline-flex rounded-2xl bg-[var(--hv-brand)] px-7 py-4 font-bold text-white">Migrate Free</Link></Reveal></div></section>;
}

function EmailFAQ() {
  const [open, setOpen] = useState(0);
  return <section className="bg-[var(--hv-brand-soft)] px-4 py-24 sm:px-6 lg:px-8"><Reveal className="mx-auto max-w-3xl text-center"><h2 className="font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-5xl">Frequently Asked Questions</h2></Reveal><Reveal className="mx-auto mt-12 max-w-4xl"><div className="space-y-3">{faqs.map(([q, a], i) => <div key={q} className="rounded-2xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)]"><button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-heading text-lg font-bold text-[var(--hv-landing-heading)]">{q}<ChevronDown className={`h-5 w-5 transition ${open === i ? "rotate-180" : ""}`} /></button><AnimatePresence initial={false}>{open === i ? <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="px-5 pb-5 leading-7 text-[var(--hv-landing-muted)]">{a}</p></motion.div> : null}</AnimatePresence></div>)}</div></Reveal></section>;
}

function EmailCTA() {
  return <section id="email-cta" className="relative overflow-hidden px-4 py-24 text-white sm:px-6 lg:px-8"><AIImage src="/images/email/cta-network-background.png" prompt="abstract blue digital network communication background, dark, high resolution, professional" className="absolute inset-0 h-full rounded-none" /><div className="absolute inset-0 bg-[#07122f]/80" /><Reveal className="relative mx-auto max-w-4xl text-center"><Sparkles className="mx-auto mb-5 h-10 w-10 text-amber-300" /><h2 className="font-heading text-4xl font-black md:text-6xl">Professional Email Hosting Starts at $2.99/mo</h2><p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">Launch branded email with security, migration help, and reliable delivery built in.</p><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><Link href="#pricing" className="rounded-2xl bg-white px-7 py-4 font-bold text-[var(--hv-brand)]">Start Free Trial</Link><Link href="/contact" className="rounded-2xl border border-white/40 px-7 py-4 font-bold text-white">Talk to Sales</Link></div></Reveal></section>;
}
