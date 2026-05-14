"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { SectionDivider } from "@/components/SectionDivider";
import AboutHero from "@/components/about/AboutHero";
import AboutMissionVision from "@/components/about/AboutMissionVision";
import AboutStats from "@/components/about/AboutStats";
import AboutStory from "@/components/about/AboutStory";
import AboutTimeline from "@/components/about/AboutTimeline";
import AboutValues from "@/components/about/AboutValues";
import AboutTeam from "@/components/about/AboutTeam";
import AboutCulture from "@/components/about/AboutCulture";
import AboutGlobalPresence from "@/components/about/AboutGlobalPresence";
import AboutAwards from "@/components/about/AboutAwards";
import AboutTestimonials from "@/components/about/AboutTestimonials";
import AboutSustainability from "@/components/about/AboutSustainability";
import AboutPress from "@/components/about/AboutPress";
import AboutCTA from "@/components/about/AboutCTA";

export default function AboutPage() {
  return (
    <SmoothScroll>
      <Header />
      <main className="bg-background font-body text-foreground dark:bg-background dark:text-foreground">
        <AboutHero /><SectionDivider />
        <AboutMissionVision /><SectionDivider />
        <AboutStats /><SectionDivider />
        <AboutStory /><SectionDivider />
        <AboutTimeline /><SectionDivider />
        <AboutValues /><SectionDivider />
        <AboutTeam /><SectionDivider />
        <AboutCulture /><SectionDivider />
        <AboutGlobalPresence /><SectionDivider />
        <AboutAwards /><SectionDivider />
        <AboutTestimonials /><SectionDivider />
        <AboutSustainability /><SectionDivider />
        <AboutPress /><SectionDivider />
        <AboutCTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
