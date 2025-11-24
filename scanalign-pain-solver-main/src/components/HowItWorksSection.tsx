import { VideoIcon, Scan, FileText, Stethoscope, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
const steps = [{
  number: "STEP 1",
  icon: VideoIcon,
  title: "Free Video Consultation",
  description: "Discuss symptoms and determine eligibility."
}, {
  number: "STEP 2",
  icon: Scan,
  title: "Your EOS Scan",
  description: "At our Harley Street Clinic"
}, {
  number: "STEP 3",
  icon: FileText,
  title: "35+ Page Results Preparation",
  description: "Assessment produced"
}, {
  number: "STEP 4",
  icon: Stethoscope,
  title: "Doctor Consultation",
  description: "Your results are reviewed by a GP"
}, {
  number: "STEP 5",
  icon: Heart,
  title: "Ongoing Patient Care",
  description: "Our support is ongoing, not just when your scan is completed"
}];
const HowItWorksSection = () => {
  return <section id="how-it-works" className="scroll-mt-24 bg-[#EFF2F5] pt-8 pb-12 relative overflow-hidden">
      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
            How it{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your journey from pain to recovery in 5 simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line (desktop only) */}
          <div className="absolute left-6 top-12 bottom-12 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden md:block" />

          <div className="space-y-6">
            {steps.map((step, index) => <div key={index} className="relative animate-fade-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                {/* Step layout */}
                <div className="flex flex-row items-start gap-4 md:gap-8">
                  {/* Icon + Step Number */}
                  <div className="flex items-center gap-2 shrink-0 my-[10px]">
                    <div className="w-10 h-10 rounded-md grid place-items-center bg-[#2299BA] shadow-subtle">
                      <step.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs md:text-sm font-bold uppercase text-gray-500">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 md:p-5 border border-border/30 hover:border-primary/30 hover:shadow-elegant transition-all duration-300 group">
                      <h3 className="text-base md:text-xl font-bold text-foreground mb-1 md:mb-2 group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>)}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-primary/5 rounded-2xl p-6 max-w-xl mx-auto backdrop-blur-sm border border-primary/20 hover:border-primary/30 transition-all duration-300">
            <h3 className="text-xl font-bold text-foreground mb-3">
              Ready to Start Your Journey?
            </h3>
            <p className="text-muted-foreground mb-4 text-sm">
              Take the first step towards understanding your pain and finding
              relief.
            </p>
            <a href="https://app.iclosed.io/e/ScanAlign/scanalign1" target="_blank" rel="noopener noreferrer">
              <Button variant="cta" size="lg" className="group shadow-elegant hover:shadow-glow px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base w-full sm:w-auto">
                Begin Your Assessment
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>;
};
export default HowItWorksSection;