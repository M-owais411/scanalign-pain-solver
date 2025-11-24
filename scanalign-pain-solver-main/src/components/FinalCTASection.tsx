import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Shield } from "lucide-react";
const FinalCTASection = () => {
  return <section className="bg-gradient-medical text-white relative overflow-hidden my-0 py-[50px]">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white/10"></div>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          {/* Main Headline */}
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Still in pain, but normal scans say you're fine?
            </h2>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              EOS can reveal the missing piece.
            </p>
          </div>
          
          {/* Sub-benefits */}
          <div className="grid md:grid-cols-3 gap-6 my-12">
            <div className="flex items-center gap-3 justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
              <span className="text-white/90">Full-body view</span>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <Clock className="w-6 h-6 text-white" />
              <span className="text-white/90">30-second scan</span>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <Shield className="w-6 h-6 text-white" />
              <span className="text-white/90">Ultra-low radiation</span>
            </div>
          </div>
          
          {/* CTA */}
          <div className="space-y-6">
            <p className="text-lg text-white/80">
              Book your free video consultation today and take the first step toward answers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://app.iclosed.io/e/ScanAlign/scanalign1" target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="xl" className="bg-white text-primary hover:bg-white/90 shadow-trust group font-semibold
                            px-8 sm:px-12 py-3 sm:py-4 
                            text-base sm:text-lg 
                            w-full sm:w-auto">
                  Book Your Free Consultation
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Button>
              </a>
              
              <div className="flex items-center gap-2 text-white/70">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm">No commitment required</span>
              </div>
            </div>
          </div>
          
          {/* Urgency/Scarcity */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-white/90 text-sm leading-relaxed">
              <strong>Don't wait for your pain to get worse.</strong> Many patients wish they had discovered 
              EOS sooner. Early detection of alignment issues can prevent more serious problems down the road.
            </p>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-white/60 text-sm">
            <div>✓ CQC Regulated</div>
            <div>✓ Harley Street Licensed</div>
            <div>✓ Qualified Radiologists</div>
            <div>✓ GDPR Compliant</div>
          </div>
        </div>
      </div>
    </section>;
};
export default FinalCTASection;