import { ArrowRight, Search, AlertCircle, CheckCircle2, Eye } from "lucide-react";

const AdonisDiscoverySection = () => {
  return (
    <section className="pt-12 pb-12 bg-[#EFF2F5] relative overflow-hidden my-[20px]">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-snug">
  <span className="text-black">
    Adonis’s EOS Scan <span className="text-[#2299BA]">Revealed It All</span>
  </span>
</h2>

          <p className="text-base text-muted-foreground max-w-md mx-auto">
            Years of pain with no clear answers. Then EOS revealed the hidden issues that
            traditional imaging had missed — changing everything.
          </p>
        </div>

        {/* Main Image Section */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          {/* Adonis Photo */}
          <div className="relative rounded-xl overflow-hidden shadow-md w-full max-w-sm md:max-w-[650px]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/60 to-white"></div>
            <img
              src="/lovable-uploads/adophoto.jpg"
              alt="Adonis standing for EOS scan"
              className="relative w-full h-auto"
            />
          </div>

          {/* Skeleton + Labels */}
          <div className="relative rounded-xl overflow-hidden shadow-md w-full max-w-sm md:max-w-[650px]">
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/60 to-white"></div>
            <img
              src="/lovable-uploads/adions.jpg"
              alt="EOS scan showing curved spine, tilted hip, leg length difference"
              className="relative w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdonisDiscoverySection;
