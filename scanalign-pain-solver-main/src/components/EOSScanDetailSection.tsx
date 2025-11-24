import { Clock, FileImage, User, Search, ArrowLeftRight, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const scanFeatures = [
  {
    icon: Clock,
    title: "Fast 30-Second Scan",
    description: "Quick and efficient",
  },
  {
    icon: FileImage,
    title: "High-Resolution Images",
    description: "Detailed anatomical insights",
  },
  {
    icon: User,
    title: "Walk-in Standing Scanner",
    description:
      "Comfortable, non-claustrophobic design. Up to 90% less radiation than X-ray",
  },
  {
    icon: Search,
    title: "Accurate Measurements",
    description: "Precise data for treatment planning",
  },
  {
    icon: ArrowLeftRight,
    title: "Front & Side Simultaneously",
    description: "Comprehensive front and side views in one scan",
  },
  {
    icon: Award,
    title: "Trusted on Harley Street",
    description: "Leading specialists rely on EOS",
  },
];

const EOSScanDetailSection = () => {
  return (
    <section className="bg-[#EFF2F5] relative overflow-hidden pt-2 pb-12">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mt-10 mb-10 animate-fade-in">
          <div className="inline-block mb-3">
            <span className="text-sm font-bold text-primary uppercase tracking-wider px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              STEP 2
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-2">
            <span className="text-black">EOS</span>{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Scan
            </span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover the root cause of your pain with full body imaging
          </p>
        </div>

        {/* ---------- MOBILE: timeline-style list ---------- */}
        <div className="block md:hidden max-w-md mx-auto relative">
          {/* Connection line */}
          <div className="absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

          <div className="space-y-4">
            {scanFeatures.map((feature, index) => {
              const Icon = feature.icon;
              const badge = String(index + 1).padStart(2, "0");
              return (
                <div
                  key={feature.title}
                  className="relative animate-fade-in"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 relative">
                      <div className="absolute inset-0 w-12 h-12 bg-gradient-primary rounded-xl opacity-20 blur-sm" />
                      <div className="relative w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-elegant">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Card */}
                    <div className="flex-1">
                      <div className="bg-background/60 backdrop-blur-sm rounded-xl p-4 shadow-subtle border border-border/30 hover:border-primary/30 hover:shadow-elegant transition-all duration-300">
                        <h3 className="text-base font-bold text-foreground mb-1.5">
                          {feature.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---------- DESKTOP/TABLET: grid layout ---------- */}
        <div className="hidden md:block max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scanFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="relative animate-fade-in group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 shadow-subtle border border-border/50 hover:shadow-elegant transition-all duration-300 h-full flex flex-col items-center text-center">
                    {/* Icon */}
                    <div className="w-12 h-12 mb-4 bg-gradient-primary rounded-xl flex items-center justify-center shadow-elegant group-hover:scale-105 transition-all duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EOSScanDetailSection;
