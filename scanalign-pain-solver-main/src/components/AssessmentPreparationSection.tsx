import { Button } from "@/components/ui/button";

const assessments = [
  {
    img: "lovable-uploads/1.png",
    title: "Postural Assessment",
    keyInsights:
      "Global Alignment | Roussouly spine type | Sagittal balance | Coronal balance",
  },
  {
    img: "/lovable-uploads/2.png",
    title: "3D Spine Assessment",
    keyInsights:
      "Cobb angles | Vertebral rotation | lordosis & kyphosis | Axial rotation",
  },
  {
    img: "/lovable-uploads/3.png",
    title: "3D Pelvic & Hip Assessment",
    keyInsights:
      "Pelvic tilt | Hip rotation | Joint symmetry | Gait influence",
  },
  {
    img: "/lovable-uploads/4.png",
    title: "3D Lower-Limb Assessments",
    keyInsights:
      "Knee alignment | Foot posture | Leg length | Load distribution",
  },
];

const AssessmentPreparationSection = () => {
  return (
    <section className="pt-4 pb-4 bg-white relative overflow-hidden my-[30px]">
      {/* Decorative background */}
      {/* <div className="absolute inset-0 opacity-3 pointer-events-none">
        <div className="absolute top-10 left-10 w-24 h-24 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-primary/30 rounded-full blur-2xl" />
      </div> */}

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-block mb-3">
            <span className="text-sm font-bold text-primary uppercase tracking-wider px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              STEP 3
            </span>
          </div>
          {/* <div className="mb-4">
            <span className="text-sm font-semibold text-primary/80 uppercase tracking-wider px-3 py-1 bg-primary/5 rounded-full border border-primary/10">
              Comprehensive Analysis
            </span>
          </div> */}
          <h2 className="text-3xl md:text-5xl font-bold mb-2">
            Preparation of{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              4 Powerful Assessments
            </span>
          </h2>
          <div className="max-w-4xl mx-auto p-2  rounded-2xl bg-background/50 backdrop-blur-sm">
            <p className="text-lg text-muted-foreground">
              Four detailed assessments from a single scan – giving you access
              to{" "}
              <span className="font-semibold text-foreground">
                35+ pages of unique results
              </span>{" "}
              that cannot be gained by any other scanner in the world.
            </p>
          </div>
        </div>

        {/* -------- MOBILE: centered tile -------- */}
        <div className="block md:hidden max-w-md mx-auto relative">
          <div className="space-y-6">
            {assessments.map((a, index) => (
              <div
                key={a.title}
                className="relative animate-fade-in"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="flex items-center gap-4">
                  {/* Icon tile */}
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded flex items-center justify-center  ">
  <img
    src={a.img}
    alt={a.title}
    className="w-12 h-12 object-contain"
    loading="lazy"
  />
</div>


                  </div>

                  {/* Content Card */}
                  <div className="flex-1">
                    <div className="bg-background/60 backdrop-blur-sm rounded-xl p-4 shadow-subtle border border-border/30 hover:border-primary/30 hover:shadow-elegant transition-all duration-300">
                      <h3 className="text-base font-bold text-foreground mb-1.5">
                        {a.title}
                      </h3>
                      <div className="mb-1">
                        <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                          Key Insights:
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {a.keyInsights}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* -------- DESKTOP/TABLET: grid -------- */}
        <div className="hidden md:block max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {assessments.map((assessment, index) => (
              <div
                key={assessment.title}
                className="relative animate-fade-in group"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div
                  className="
                    bg-white/90 backdrop-blur-sm rounded-2xl
                    p-6 md:p-7
                    border border-slate-200/70
                    shadow-[0_4px_20px_rgba(2,6,23,0.06)]
                    hover:shadow-[0_12px_40px_rgba(2,6,23,0.12)]
                    hover:border-slate-300
                    transition-all duration-300
                    h-full
                  "
                >
                  <div className="flex items-start gap-5 md:gap-6">
                    {/* Black Icon Tile */}
                    <div className="shrink-0">
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl grid place-items-center ">
                        <img
                          src={assessment.img}
                          alt={assessment.title}
                          className="w-16 h-16 md:w-14 md:h-14 object-contain "
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1">
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                        {assessment.title}
                      </h3>
                      <div className="mb-1.5">
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                          Key Insights:
                        </span>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {assessment.keyInsights}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AssessmentPreparationSection;
