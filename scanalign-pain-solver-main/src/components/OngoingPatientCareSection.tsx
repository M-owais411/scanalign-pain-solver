import { Button } from "@/components/ui/button";

const careStages = [
  {
    title: "Support from",
    titleHighlight: "the Beginning",
    description: "We guide you through your scan so you feel confident, informed, and cared for."
  },
  {
    title: "Helping You",
    titleHighlight: "Understand Your Results",
    description: "We ensure you clearly know what your results mean and what comes next."
  },
  {
    title: "Ongoing Care for",
    titleHighlight: "Lasting Benefit",
    description: "We follow up a few months afterward to make sure you've fully benefited from your treatment plan."
  }
];

const OngoingPatientCareSection = () => {
  return (
    <section className="pt-2 bg-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mt-10 mb-12 animate-fade-in">
          <div className="inline-block mb-3">
            <span className="text-sm font-bold text-primary uppercase tracking-wider px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              STEP 5
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-2">
            Ongoing{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">Patient Care</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A journey of lasting care & Trust
          </p>
        </div>
        
        {/* Care Stages Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {careStages.map((stage, index) => (
              <div 
                key={index} 
                className="relative animate-fade-in flex" 
                style={{animationDelay: `${index * 0.2}s`}}
              >
                {/* Timeline line */}
                <div className="flex flex-col items-center mr-6">
                  <div className="w-4 h-4 bg-gradient-primary rounded-full shadow-elegant flex-shrink-0"></div>
                  <div className="w-0.5 h-20 bg-gradient-to-b from-primary to-primary/20 mt-2"></div>
                </div>
                
                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 shadow-subtle border border-primary/20 hover:shadow-elegant transition-all duration-300 border-l-4 border-l-primary">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
                      {stage.title}{" "}
                      <span className="bg-gradient-primary bg-clip-text text-transparent">
                        {stage.titleHighlight}
                      </span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* CTA Section */}
        <div className="text-center mt-12 animate-fade-in">
          <div className="bg-gradient-primary/5 rounded-3xl p-6 max-w-2xl mx-auto backdrop-blur-sm border border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-3">
              Experience Comprehensive Patient Care
            </h3>
            <p className="text-muted-foreground mb-4">
              Join our ongoing care program and receive dedicated support throughout your health journey
            </p>
            <a
              href="https://app.iclosed.io/e/ScanAlign/scanalign1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                variant="cta" 
                size="xl" 
                className="group shadow-elegant
                          px-8 sm:px-12 py-3 sm:py-4 
                          text-base sm:text-lg 
                          w-full sm:w-auto"
              >
                Start Your Care Journey
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OngoingPatientCareSection;