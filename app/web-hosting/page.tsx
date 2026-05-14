import type { Metadata } from "next";
import HostvibeHeader from "@/components/hostvibe/header";
import { HostvibeFooter } from "@/components/hostvibe/shared";
import HeroSection from "@/components/web-hosting/HeroSection";
import TrustBar from "@/components/web-hosting/TrustBar";
import FeaturesGrid from "@/components/web-hosting/FeaturesGrid";
import PerformanceSection from "@/components/web-hosting/PerformanceSection";
import HostingPlansTeaser from "@/components/web-hosting/HostingPlansTeaser";
import PricingSection from "@/components/pricing";
import TechStackSection from "@/components/web-hosting/TechStackSection";
import ComparisonTable from "@/components/web-hosting/ComparisonTable";
import TestimonialsSection from "@/components/web-hosting/TestimonialsSection";
import FaqSection from "@/components/web-hosting/FaqSection";
import CtaBanner from "@/components/web-hosting/CtaBanner";

export const metadata: Metadata = {
  title: "Web Hosting — Fast, Reliable & Affordable | YourBrand",
  description:
    "NVMe-powered web hosting with 99.9% uptime, free SSL, 1-click installs, and 24/7 expert support. Plans from $2.99/mo.",
};

const WEB_HOSTING_ALLOWED_PRICING_TABS = ["startup", "pro"] as const;

export default function WebHostingPage() {
  return (
    <>
      <HostvibeHeader />
      <main className="hvx-web-hosting overflow-x-hidden bg-[var(--wh-bg)] font-body text-[var(--wh-text)]">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[var(--wh-grid)] opacity-30 [background-size:24px_24px]" />
        <HeroSection />
        <TrustBar />
        <FeaturesGrid />
        <PerformanceSection />
        <HostingPlansTeaser />
        <section id="pricing" className="scroll-mt-20 py-24">
          <div className="mx-auto mb-16 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">Transparent Pricing</p>
            <h2 className="font-heading text-4xl font-bold text-[var(--wh-text)] md:text-5xl">
              Simple plans. <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">No surprises.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--wh-muted)]">
              All plans include free domain, SSL, daily backups, and 24/7 support.
            </p>
          </div>
          <PricingSection allowedTabIds={WEB_HOSTING_ALLOWED_PRICING_TABS} />
        </section>
        <TechStackSection />
        <ComparisonTable />
        <TestimonialsSection />
        <FaqSection />
        <CtaBanner />
      </main>
      <HostvibeFooter />
    </>
  );
}
