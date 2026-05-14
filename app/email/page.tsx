"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { EmailHero } from "@/components/email/EmailHero";
import { EmailTrustBar } from "@/components/email/EmailTrustBar";
import { EmailFeatures } from "@/components/email/EmailFeatures";
import { EmailHowItWorks } from "@/components/email/EmailHowItWorks";
import { EmailSecurity } from "@/components/email/EmailSecurity";
import { EmailPricing } from "@/components/email/EmailPricing";
import { EmailComparison } from "@/components/email/EmailComparison";
import { EmailTestimonials } from "@/components/email/EmailTestimonials";
import { EmailMigration } from "@/components/email/EmailMigration";
import { EmailFAQ } from "@/components/email/EmailFAQ";
import { EmailCTA } from "@/components/email/EmailCTA";

export default function EmailPage() {
  return (
    <>
      <Header />
      <main className="hvx-email overflow-x-hidden bg-background bg-[var(--hv-landing-bg)] font-body text-foreground text-[var(--hv-landing-text)]">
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
