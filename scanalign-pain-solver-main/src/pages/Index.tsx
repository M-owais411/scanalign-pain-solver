import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TraditionalVsEOSSection from "@/components/TraditionalVsEOSSection";
import LyingDownVsStandingSection from "@/components/LyingDownVsStandingSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import WhyEOSSection from "@/components/WhyEOSSection";
import NobelPrizeSection from "@/components/NobelPrizeSection";
import AdonisDiscoverySection from "@/components/AdonisDiscoverySection";
import VideoSection from "@/components/VideoSection";
import RadiationSafetySection from "@/components/RadiationSafetySection";
import RadiationComparisonImage from "@/components/RadiationComparisonImage";
import ProblemStatementSection from "@/components/ProblemStatementSection";
import HiddenTruthSection from "@/components/HiddenTruthSection";
import ReadyToFindRootCauseSection from "@/components/ReadyToFindRootCauseSection";
import SystemicApproachSection from "@/components/SystemicApproachSection";
import PriceComparisonSection from "@/components/PriceComparisonSection";
import TeamSection from "@/components/TeamSection";
import PartnershipSection from "@/components/PartnershipSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import VideoConsultationDetailSection from "@/components/VideoConsultationDetailSection";
import EOSScanDetailSection from "@/components/EOSScanDetailSection";
import AssessmentPreparationSection from "@/components/AssessmentPreparationSection";
import DoctorConsultationSection from "@/components/DoctorConsultationSection";
import OngoingPatientCareSection from "@/components/OngoingPatientCareSection";
import NobelPrizeBannerSection from "@/components/NobelPrizeBannerSection";
import WhatYouGetSection from "@/components/WhatYouGetSection";
import PatientSupportSection from "@/components/PatientSupportSection";
import FAQSection from "@/components/FAQSection";
import ReviewsSection from "@/components/ReviewsSection";
import TriedEverythingSection from "@/components/TriedEverythingSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";
import LazySection from "@/components/LazySection";
const Index = () => {
  return <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      {/* Main Content Flow */}
      <div className="space-y-0">
        <TraditionalVsEOSSection />
        <LyingDownVsStandingSection />
        <ReviewsSection />
        <TriedEverythingSection />
        <HiddenTruthSection />
        
        <LazySection>
          <SystemicApproachSection />
        </LazySection>
        
        <LazySection>
          <ReadyToFindRootCauseSection />
        </LazySection>
        
        <LazySection>
          <AdonisDiscoverySection />
        </LazySection>
        
        <LazySection>
          <VideoSection />
        </LazySection>
        
        <LazySection>
          <ProblemSolutionSection />
        </LazySection>
        
        <LazySection className="bg-gradient-section">
          <WhyEOSSection />
        </LazySection>
        
        <LazySection>
          <NobelPrizeSection />
        </LazySection>
        
        <LazySection>
          <RadiationSafetySection />
        </LazySection>
        
        <LazySection className="bg-gradient-section">
          <ProblemStatementSection />
        </LazySection>
        
          <div className="bg-gradient-section">
            <HowItWorksSection />
          </div>
        
        <LazySection>
          <VideoConsultationDetailSection />
        </LazySection>
        
        <LazySection>
          <EOSScanDetailSection />
        </LazySection>
        
        <LazySection>
          <AssessmentPreparationSection />
        </LazySection>
        
        <LazySection>
          <DoctorConsultationSection />
        </LazySection>
        
        <LazySection>
          <OngoingPatientCareSection />
        </LazySection>
        
        <LazySection>
          <NobelPrizeBannerSection />
        </LazySection>
        
        <LazySection>
          <TeamSection />
        </LazySection>
        
        <LazySection>
          <PartnershipSection />
        </LazySection>
        
        <LazySection>
          <RadiationComparisonImage />
        </LazySection>
        
          <PriceComparisonSection />
        
        <LazySection>
          <WhatYouGetSection />
        </LazySection>
        
          <FAQSection />
        
        <LazySection>
          <FinalCTASection />
        </LazySection>
      </div>
      
      <Footer />
    </div>;
};
export default Index;