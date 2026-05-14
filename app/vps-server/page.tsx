"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  VpsAddOns,
  VpsBlogTeaser,
  VpsControl,
  VpsDeployTimeline,
  VpsFinalCTA,
  VpsHero,
  VpsMonitoring,
  VpsNetwork,
  VpsOsTemplates,
  VpsPerformance,
  VpsPlanTypes,
  VpsPricing,
  VpsResourceCalculator,
  VpsSecurity,
  VpsStatsBar,
  VpsTestimonials,
  VpsUseCases,
} from "@/components/vps-server";

export default function VpsServerPage() {
  return (
    <>
      <Header />
      <main className="hvx-vps-server overflow-x-hidden bg-background bg-[var(--vps-page-bg)] font-body text-foreground text-[var(--vps-text)]">
        <VpsHero />
        <VpsStatsBar />
        <VpsPlanTypes />
        <VpsPerformance />
        <VpsControl />
        <VpsPricing />
        <VpsNetwork />
        <VpsSecurity />
        <VpsUseCases />
        <VpsTestimonials />
        <VpsDeployTimeline />
        <VpsResourceCalculator />
        <VpsOsTemplates />
        <VpsMonitoring />
        <VpsAddOns />
        <VpsBlogTeaser />
        <VpsFinalCTA />
      </main>
      <Footer />
    </>
  );
}
