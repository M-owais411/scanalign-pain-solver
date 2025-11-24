import { X, Check, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type InfoCardProps = {
  intent: "bad" | "good";
  titleEmphasis: string;
  titleRest: string;
  body: string;
};

const InfoCard = ({ intent, titleEmphasis, titleRest, body }: InfoCardProps) => {
  const isGood = intent === "good";
  const iconWrap =
    "rounded-2xl flex items-center justify-center shadow-md shrink-0 bg-white/60 backdrop-blur-sm";
  const iconSize = "w-12 h-12 sm:w-16 sm:h-16";
  const gridCols = "grid grid-cols-[3.25rem_1fr] sm:grid-cols-[4rem_1fr] gap-3 sm:gap-4";

  return (
    <Card className="relative overflow-visible border border-border/50 bg-card shadow-lg hover:shadow-xl transition-all duration-300">
      <CardContent className="p-5 sm:p-8">
        <div className={`${gridCols} items-start text-left`}>
          {/* Icon */}
          <div
            className={`${iconSize} ${iconWrap} ${
              isGood ? "text-primary bg-primary/10" : "text-destructive bg-destructive/10"
            }`}
          >
            {isGood ? <Check className="w-6 h-6 sm:w-8 sm:h-8" /> : <X className="w-6 h-6 sm:w-8 sm:h-8" />}
          </div>

          {/* Text */}
          <div>
            {/* IMPORTANT: no flex on the heading so wrapping is natural */}
            <h3 className="text-[18px] sm:text-2xl font-extrabold leading-tight text-foreground mb-2 sm:mb-3">
              <span className={isGood ? "text-primary" : "text-red-600"}>{titleEmphasis}</span>{" "}
              <span className="text-foreground">{titleRest}</span>
            </h3>

            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
              {body}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const HiddenTruthSection = () => {
  return (
    <section className="pt-4 pb-8 lg:pt-4 lg:pb-8 relative overflow-hidden relative bg-[#EFF2F5] overflow-hidden py-section">
      <div className="relative z-10 container mx-auto px-4 my-[20px]">
        {/* Header */}
        <div className="max-w-5xl mx-auto text-center mb-4 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent mb-4 sm:mb-6">
            <span className="text-[#000000]">The Hidden Truth About </span>
            <span className="text-red-500">Chronic Pain</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Your pain isn't random, it's your body's way of communicating something is wrong.
          </p>
        </div>

        {/* Two Cards */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
          <InfoCard
            intent="bad"
            titleEmphasis="Temporary relief"
            titleRest="fails to treat the root cause"
            body="Pain isn't random, it's a message. But if no one's truly listening, that message gets lost in symptom-chasing treatments."
          />

          <InfoCard
            intent="good"
            titleEmphasis="Real relief"
            titleRest="comes from treating the root cause"
            body="Chiropractic, osteopathy, and physio may ease symptoms, but without a clear diagnosis of the underlying issue, the cycle repeats."
          />
        </div>

        {/* Doctor block */}
        <div className="max-w-5xl mx-auto">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
            <div className="relative p-6 sm:p-8 md:p-10 bg-gradient-to-r from-primary/10 via-white/50 to-secondary/10 rounded-2xl border border-primary/20 backdrop-blur-sm hover:border-primary/40 transition-all duration-500 group-hover:shadow-2xl">
              <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
                {/* Image + Name */}
                <div className="flex flex-col items-center gap-2 text-center shrink-0">
                  <div className="w-24 h-24 rounded-full overflow-hidden group-hover:scale-110 transition-transform duration-300">
                    <img
                      src="/lovable-uploads/dr-simon-blease.png"
                      alt="Dr. Simon Blease"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-bold text-muted-foreground">Dr. Simon Blease</p>
                </div>

                {/* Text */}
                <div className="text-left">
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-3 sm:mb-4 group-hover:text-primary transition-colors duration-300">
                    Your pain is a domino effect, often triggered elsewhere in the body
                  </p>

                  <p className="text-muted-foreground text-base sm:text-lg leading-relaxed relative pl-8">
                    <Quote className="w-6 h-6 text-primary/30 absolute -top-1 left-0 rotate-180" />
                    Back pain might not be in your back. It could start in your feet, posture, habits or even internal
                    imbalances. We look at your whole system to find the real source. Most treatments focus on where it
                    hurts, not why it's happening — keeping you in an endless loop of temporary fixes.
                    <Quote className="w-6 h-6 text-primary/30 inline-block ml-1 -mt-1" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>      
    </section>
  );
};

export default HiddenTruthSection;
