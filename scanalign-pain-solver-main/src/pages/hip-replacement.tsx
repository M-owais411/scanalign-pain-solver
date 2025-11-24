// src/pages/hip-replacement.tsx
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LazySection from "@/components/LazySection";
import { useEffect } from "react";

/** TOP: Hip-specific Folds 1–4 */
import HipFold1Intro from "@/components/hip/HipFold1Intro";
import HipFold2WhyEOS from "@/components/hip/HipFold2WhyEOS";
import HipFold3Multimedia from "@/components/hip/HipFold3Multimedia";
import HipFold4Authority from "@/components/hip/HipFold4Authority";
/** MAIN LANDING FLOW (generic). Reuse your index sections BUT skip Hero & FAQ */
import TraditionalVsEOSSection from "@/components/TraditionalVsEOSSection";
import LyingDownVsStandingSection from "@/components/LyingDownVsStandingSection";
import ReviewsSection from "@/components/ReviewsSection";
import TriedEverythingSection from "@/components/TriedEverythingSection";
import HiddenTruthSection from "@/components/HiddenTruthSection";
import SystemicApproachSection from "@/components/SystemicApproachSection";
import ReadyToFindRootCauseSection from "@/components/ReadyToFindRootCauseSection";
import AdonisDiscoverySection from "@/components/AdonisDiscoverySection";
import VideoSection from "@/components/VideoSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import WhyEOSSection from "@/components/WhyEOSSection";
import NobelPrizeSection from "@/components/NobelPrizeSection";
import RadiationSafetySection from "@/components/RadiationSafetySection";
import ProblemStatementSection from "@/components/ProblemStatementSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import VideoConsultationDetailSection from "@/components/VideoConsultationDetailSection";
import EOSScanDetailSection from "@/components/EOSScanDetailSection";
import AssessmentPreparationSection from "@/components/AssessmentPreparationSection";
import DoctorConsultationSection from "@/components/DoctorConsultationSection";
import OngoingPatientCareSection from "@/components/OngoingPatientCareSection";
import NobelPrizeBannerSection from "@/components/NobelPrizeBannerSection";
import TeamSection from "@/components/TeamSection";
import PartnershipSection from "@/components/PartnershipSection";
import RadiationComparisonImage from "@/components/RadiationComparisonImage";
import PriceComparisonSection from "@/components/PriceComparisonSection";
import WhatYouGetSection from "@/components/WhatYouGetSection";

/** BOTTOM: Hip-specific Folds 5–16 */
import HipFold5PainAfterSurgery from "@/components/hip/HipFold5PainAfterSurgery";
import HipFold6PreOpPlanning from "@/components/hip/HipFold6PreOpPlanning";
import HipFold7WhenToImage from "@/components/hip/HipFold7WhenToImage";
import HipFold8Recovery from "@/components/hip/HipFold8Recovery";
import HipFold9TeamUse from "@/components/hip/HipFold9TeamUse";
import HipFold10SignsForReview from "@/components/hip/HipFold10SignsForReview";
import HipFold11PrepAndExpect from "@/components/hip/HipFold11PrepAndExpect";
import HipFold12Risks from "@/components/hip/HipFold12Risks";
import HipFold13ExpertView from "@/components/hip/HipFold13ExpertView";
import HipFold14StandingVsLying from "@/components/hip/HipFold14StandingVsLying";
import HipFold15WhatWeMeasure from "@/components/hip/HipFold15WhatWeMeasure";
import HipFold16OverviewAndFAQ from "@/components/hip/HipFold16OverviewAndFAQ";

export default function HipReplacement() {
  useEffect(() => {
  // --- Page title ---
  document.title = " Hip replacement alignment planning and recovery";

  // --- Description ---
  const setMeta = (name: string, content: string) => {
    let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("name", name);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  setMeta(
    "description",
"Hip replacement planning and recovery with standing alignment imaging to support decisions before and after surgery."  );

  // --- Canonical ---
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = "https://scanalign.co.uk/hip-replacement";

  // --- Optional: Open Graph (for social sharing) ---
  const setOG = (property: string, content: string) => {
    let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("property", property);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  setOG("og:title", "Hip replacement alignment planning and recovery");
  setOG("og:description", "Hip replacement planning and recovery with standing alignment imaging to support decisions before and after surgery.");
  setOG("og:type", "article");
  setOG("og:url", "https://scanalign.co.uk/hip-replacement");
  setOG("og:image", "https://scanalign.co.uk/assets/eos-scanner-hero.jpg");
}, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* ✅ Folds 1–4 (top keyword-specific) */}
      <HipFold1Intro />
      <HipFold2WhyEOS />
      <HipFold3Multimedia />
      <HipFold4Authority />

      {/* 🚫 Generic sections — visible to users, ignored for snippets/ranking */}
      {/* Per SEO brief, wrap in data-nosnippet so Google ignores for snippets/ranking */}
      <div data-nosnippet>
        <TraditionalVsEOSSection />
        <LyingDownVsStandingSection />
        <ReviewsSection />
        <TriedEverythingSection />
        <HiddenTruthSection />

        <LazySection><SystemicApproachSection /></LazySection>
        <LazySection><ReadyToFindRootCauseSection /></LazySection>
        <LazySection><AdonisDiscoverySection /></LazySection>
        <LazySection><VideoSection /></LazySection>
        <LazySection><ProblemSolutionSection /></LazySection>
        <LazySection className="bg-gradient-section"><WhyEOSSection /></LazySection>
        <LazySection><NobelPrizeSection /></LazySection>
        <LazySection><RadiationSafetySection /></LazySection>
        <LazySection><ProblemStatementSection /></LazySection>
        <LazySection className="bg-gradient-section"><HowItWorksSection /></LazySection>
        <LazySection><VideoConsultationDetailSection /></LazySection>
        <LazySection><EOSScanDetailSection /></LazySection>
        <LazySection><AssessmentPreparationSection /></LazySection>
        <LazySection><DoctorConsultationSection /></LazySection>
        <LazySection><OngoingPatientCareSection /></LazySection>
        <LazySection><NobelPrizeBannerSection /></LazySection>
        <LazySection><TeamSection /></LazySection>
        <LazySection><PartnershipSection /></LazySection>
        <LazySection><RadiationComparisonImage /></LazySection>
        <LazySection><PriceComparisonSection /></LazySection>
        <LazySection><WhatYouGetSection /></LazySection>
      </div>

      {/* ✅ Folds 5–16 (bottom keyword-specific) */}
      <HipFold5PainAfterSurgery />
      <HipFold6PreOpPlanning />
      <HipFold7WhenToImage />
      <HipFold8Recovery />
      <HipFold9TeamUse />
      <HipFold10SignsForReview />
      <HipFold11PrepAndExpect />
      <HipFold12Risks />
      <HipFold13ExpertView />
      <HipFold14StandingVsLying />
      <HipFold15WhatWeMeasure />
      <HipFold16OverviewAndFAQ />

      <Footer />
    </div>
  );
}
