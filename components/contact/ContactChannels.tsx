"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { BookOpen, Mail, MessageCircle, Phone } from "lucide-react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { SectionWrapper } from "@/components/SectionWrapper";
import { fadeLeft, scaleIn, staggerContainer, tiltIn } from "@/lib/motion-variants";

const channels = [
  { title: "Live Chat", detail: "Chat with us right now", badge: "Online Now", icon: MessageCircle, cta: "Start Chat", href: "#", primary: true, className: "md:col-span-2 md:row-span-2" },
  { title: "Email Support", detail: "support@namecadre.com", badge: "< 2hr Response", icon: Mail, cta: "Send Email", href: "mailto:support@namecadre.com" },
  { title: "Phone", detail: "+1 (800) 555-0123", badge: "Mon–Fri, 9am–6pm EST", icon: Phone, cta: "Call Now", href: "tel:+18005550123" },
  { title: "Help Center", detail: "1,200+ articles and guides", badge: "Always Available", icon: BookOpen, cta: "Browse Docs", href: "/", className: "md:col-span-2" },
];

export default function ContactChannels() {
  return (
    <SectionWrapper id="contact-channels" className="bg-background py-20 md:py-28" variants={tiltIn}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div variants={fadeLeft} className="lg:col-span-4">
            <AnimatedHeadline text="Multiple Ways to Reach Us" className="font-heading text-3xl font-bold text-foreground dark:text-foreground md:text-4xl" />
            <p className="mt-4 text-muted-foreground dark:text-muted-foreground">
              Pick the channel that matches your urgency. For technical emergencies, start with live chat.
            </p>
            <div className="mt-6 rounded-2xl border border-border bg-muted/40 p-4 dark:border-border dark:bg-muted/20">
              <p className="text-sm font-semibold text-foreground dark:text-foreground">Support Coverage</p>
              <p className="mt-2 text-sm text-muted-foreground dark:text-muted-foreground">Average first response: 11 minutes on chat, 47 minutes by email.</p>
            </div>
          </motion.div>

          <motion.div variants={staggerContainer} className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {channels.map(({ icon: Icon, ...c }) => (
              <motion.div
                key={c.title}
                variants={scaleIn}
                whileHover={{ rotateX: 2, rotateY: -2, y: -4 }}
                className={`rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-primary dark:border-border dark:bg-card ${c.className ?? ""}`}
              >
                <Icon className="h-8 w-8 text-primary dark:text-primary" />
                <h3 className="mt-4 font-heading text-xl text-foreground dark:text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground dark:text-muted-foreground">{c.detail}</p>
                <span className="mt-3 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/15 dark:text-primary">{c.badge}</span>
                <Link href={c.href} className={`mt-5 inline-flex rounded-lg px-4 py-2 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-primary ${c.primary ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground dark:border-border dark:bg-background dark:text-foreground"}`}>
                  {c.cta}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
