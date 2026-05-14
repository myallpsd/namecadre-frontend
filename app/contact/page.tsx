"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ContactHero from "@/components/contact/ContactHero";
import ContactChannels from "@/components/contact/ContactChannels";
import ContactForm from "@/components/contact/ContactForm";
import ContactOffices from "@/components/contact/ContactOffices";
import ContactMap from "@/components/contact/ContactMap";
import ContactFAQ from "@/components/contact/ContactFAQ";
import ContactSupportTiers from "@/components/contact/ContactSupportTiers";
import ContactLiveStatus from "@/components/contact/ContactLiveStatus";
import ContactTestimonials from "@/components/contact/ContactTestimonials";
import ContactPartnership from "@/components/contact/ContactPartnership";
import ContactNewsletter from "@/components/contact/ContactNewsletter";
import ContactSocialProof from "@/components/contact/ContactSocialProof";
import ContactFinalCTA from "@/components/contact/ContactFinalCTA";

export default function ContactPage() {
  return (
    <SmoothScroll>
      <Header />
      <main className="bg-background font-body text-foreground dark:bg-background dark:text-foreground">
        <ContactHero />
        <ContactChannels />
        <ContactForm />
        <ContactOffices />
        <ContactMap />
        <ContactFAQ />
        <ContactSupportTiers />
        <ContactLiveStatus />
        <ContactTestimonials />
        <ContactPartnership />
        <ContactNewsletter />
        <ContactSocialProof />
        <ContactFinalCTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
