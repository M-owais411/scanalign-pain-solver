import { Handshake, TrendingUp, Clock, HelpCircle, MessageCircle, ArrowLeftRight, Cross, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const consultationFeatures = [
  {
    icon: Handshake,
    title: "Unbiased Consultation",
    description: "Receive an impartial medical opinion from our doctors.",
  },
  {
    icon: TrendingUp,
    title: "Step-Step Guidance",
    description: "Your doctor will walk you through your EOS results in clear detail.",
  },
  {
    icon: Clock,
    title: "30-Minute Results Review",
    description: "Take the time to discuss and fully understand your scan findings.",
  },
  {
    icon: HelpCircle,
    title: "Ask Questions About Results",
    description: "Get clear answers to any concerns directly from your doctor.",
  },
  {
    icon: MessageCircle,
    title: "Discuss Your Concerns",
    description: "Share your health history and symptoms openly with the doctor.",
  },
  {
    icon: ArrowLeftRight,
    title: "Referral to Your Own Specialist",
    description: "We can forward your results securely to your chosen specialist.",
  },
  {
    icon: Cross,
    title: "Onward Specialist Referral",
    description: "If needed, we’ll recommend the right consultant for further care.",
  },
  {
    icon: Users,
    title: "Connect with Our Radiologist",
    description: "Your specialist can liaise directly with our radiologist if required.",
  },
];

const DoctorConsultationSection = () => {
  return (
    <section className="bg-[#EFF2F5] relative overflow-hidden pt-12 pb-12">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-block mb-3">
            <span className="text-sm font-bold text-primary uppercase tracking-wider px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              STEP 4
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-2">
            Doctor Video{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Consultation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Get personalised insights and discuss your health with an expert
          </p>
        </div>
        
        {/* ---------- MOBILE: timeline-style list ---------- */}
        <div className="block md:hidden max-w-md mx-auto relative">
          {/* Connection line */}
          <div className="absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
          <div className="space-y-4">
            {consultationFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="relative animate-fade-in"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-xl grid place-items-center bg-primary/80 shadow-subtle">
                        <Icon className="w-6 h-6 text-white leading-none" />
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultationFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="relative animate-fade-in group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 shadow-subtle border border-border/50 hover:shadow-elegant transition-all duration-300 h-full flex flex-col items-center text-center">
                    {/* Icon */}
                    <div className="w-12 h-12 mb-6 rounded-xl grid place-items-center bg-gradient-primary shadow-elegant group-hover:scale-105 transition-all duration-300">
                      <Icon className="w-6 h-6 text-white leading-none" />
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

export default DoctorConsultationSection;
