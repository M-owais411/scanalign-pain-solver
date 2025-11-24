import {
  Clock,
  MessageCircle,
  FileText,
  MapPin,
  Target,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: Clock,
    title: "30-min deep dive consultation",
    description: "We'll review your history of pain and treatments",
  },
  {
    icon: MessageCircle,
    title: "Discuss your pain in detail",
    description: "Dedicated time with a qualified EOS specialist",
  },
  {
    icon: FileText,
    title: "Taking your medical history",
    description: "Discover potential benefits of full body scanning",
  },
  {
    icon: MapPin,
    title: "We need to understand your journey",
    description:
      "We start by understanding your experience and the results of past care",
  },
  {
    icon: Target,
    title: "How EOS can specifically help you",
    description:
      "See how detailed scans can reveal entire body causes of pain",
  },
  {
    icon: CheckCircle,
    title: "Review your eligibility",
    description:
      "Share a comfortable online consultation to inspect your background",
  },
];

const VideoConsultationDetailSection = () => {
  return (
    <section className="bg-background relative overflow-hidden pt-12 pb-12">
      {/* Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-3">
            <span className="text-sm font-bold text-primary uppercase tracking-wider px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              STEP 1
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-2">
            Free Initial Video Consultation with our{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              EOS Specialist
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Initial video consultation - How speaking to an EOS specialist will
            benefit you
          </p>
        </div>

        {/* -------- MOBILE -------- */}
        <div className="block md:hidden max-w-md mx-auto">
          <div className="space-y-5">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="relative animate-fade-in"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl grid place-items-center bg-primary/80 shadow-subtle shrink-0">
                    <benefit.icon className="w-6 h-6 text-white leading-none" />
                  </div>

                  {/* Card */}
                  <div className="flex-1 rounded-xl border border-border/30 bg-background/80 backdrop-blur-sm shadow-subtle px-4 py-3">
                    <h3 className="text-base font-bold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* -------- DESKTOP / TABLET -------- */}
        <div className="hidden md:block max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="relative animate-fade-in group h-full"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-full flex flex-col items-center justify-start text-center bg-background/80 backdrop-blur-sm rounded-2xl p-6 shadow-subtle border border-border/50 hover:shadow-elegant transition-all duration-300">
                  {/* Icon */}
                  <div className="w-12 h-12 mb-5 rounded-xl flex items-center justify-center bg-gradient-primary group-hover:scale-105 transition-all duration-300 shadow-elegant">
                    <benefit.icon className="w-6 h-6 text-white leading-none" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoConsultationDetailSection;
