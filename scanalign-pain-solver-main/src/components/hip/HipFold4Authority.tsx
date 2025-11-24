import { Award, Quote, Stethoscope } from "lucide-react";

const HipFold4Authority = () => {
  return (
    <section className="py-section bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            {/* <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-2 rounded-full mb-6">
              <Award className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-blue-700">Expert Perspective</span>
            </div> */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              What experienced specialists say about{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                clarity and usefulness
              </span>{" "}
              in hip replacement
            </h2>
          </div>

          {/* Quote Card */}
          <div className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 rounded-2xl shadow-trust p-8 sm:p-12 border-2 border-blue-100">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 text-blue-200">
              <Quote className="w-16 h-16 sm:w-20 sm:h-20 opacity-50" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <blockquote className="text-xl sm:text-2xl lg:text-3xl font-medium text-foreground/90 leading-relaxed mb-8">
                "An EOS Scan provides weight-bearing, full-length images that add essential alignment detail for hip replacement planning and post-operative review."
              </blockquote>

              {/* Doctor Info */}
              <div className="flex items-start gap-6 pt-6 border-t-2 border-blue-200">
                <div className="flex-shrink-0">
                  <img
                    src="/lovable-uploads/dr-simon-blease.png"
                    alt="Dr. Simon Blease"
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shadow-lg border-4 border-white"
                  />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-xl sm:text-2xl text-primary mb-2">
                    Dr. Simon Blease
                  </div>
                  <div className="text-base sm:text-lg text-foreground/70 space-y-1">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="w-4 h-4 text-blue-600" />
                      <span>Senior Consultant Radiologist</span>
                    </div>
                    <div>The Harley Street Hospital, London</div>
                    <div className="text-sm italic text-foreground/60 mt-2">
                      ScanAlign Specialist Editor
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute bottom-6 right-6 text-purple-200 opacity-30">
              <Award className="w-16 h-16 sm:w-20 sm:h-20" />
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm">
            <span className="flex items-center gap-2 bg-blue-50 border border-blue-200 px-5 py-3 rounded-full text-[#2299ba] font-medium">
              <Award className="w-5 h-5" />
              Harley Street, London
            </span>
            <span className="flex items-center gap-2 bg-blue-50 border border-blue-200 px-5 py-3 rounded-full text-[#2299ba] font-medium">
              <Stethoscope className="w-5 h-5" />
              Specialist-Led Care
            </span>
            <span className="flex items-center gap-2 bg-blue-50 border border-blue-200 px-5 py-3 rounded-full text-[#2299ba] font-medium">
              <Award className="w-5 h-5" />
              Nobel Prize Technology
            </span>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <a
              href="https://app.iclosed.io/e/ScanAlign/scanalign1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
            >
              <span className="text-lg">Start Your Assessment</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HipFold4Authority;
