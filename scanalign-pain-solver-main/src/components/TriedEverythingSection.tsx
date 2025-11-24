import { Stethoscope, Pill, User, Activity, Bone, Cross } from "lucide-react";
import backPainImage from "@/assets/back-pain-illustration-optimized.webp";
const treatments = [{
  name: "Osteo",
  icon: Bone
}, {
  name: "Chiro",
  icon: User
}, {
  name: "Painkillers",
  icon: Pill
}, {
  name: "GP",
  icon: Stethoscope
}, {
  name: "Physio",
  icon: Activity
}, {
  name: "Orthopod",
  icon: Cross
} // 👈 Added Orthopod
];
const TriedEverythingSection = () => {
  return <section className="py-8 lg:py-section relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-background to-muted/30"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-6">
  <h2 className="text-2xl lg:text-5xl font-bold text-[#000000]">
    “I've tried everything...<span className="text-red-500"> &nbsp; But my pain is still there?"</span> 

  </h2>
</div>


          {/* Treatment Journey */}
          <div className="relative">
            {/* Central line (desktop only) */}
            {/* <div className="absolute top-1/2 left-8 right-8 h-0.5 bg-gradient-to-r from-muted via-primary/30 to-muted transform -translate-y-1/2 hidden lg:block"></div> */}
            
            {/* Grid - now 3 columns base, scales up nicely */}
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-6 mb-6">
              {treatments.map((treatment, index) => {
              const Icon = treatment.icon;
              return <div key={treatment.name} className="relative group animate-fade-in" style={{
                animationDelay: `${index * 0.1}s`
              }}>
                    {/* Connector dot (desktop only) */}
                    <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:block group-hover:bg-primary/40 transition-colors"></div>
                    
                    {/* Treatment Card */}
                    <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-lg px-2 py-3 sm:p-4 hover:bg-card hover:border-primary/30 transition-all duration-300 hover:scale-105 group-hover:shadow-lg text-center">
                      <div className="flex flex-col items-center gap-1 sm:gap-2">
                        {/* Icon */}
                        <div className="w-10 h-10 flex items-center justify-center bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-medium text-foreground text-xs sm:text-sm">{treatment.name}</span>
                      </div>
                    </div>
                  </div>;
            })}
            </div>

            {/* Reality Check */}
            <div className="relative -mt-2">
              <div className="relative max-w-sm mx-auto">
                <div className="relative overflow-hidden rounded-lg shadow-lg">
                  <img src={backPainImage} alt="Person still in pain" className="w-full h-36 sm:h-40 object-cover" />
                </div>
                
                {/* Text */}
                {/* <div className="text-center mt-3\n\n">
                  <h3 className="text-xl font-bold text-red-600 mb-1 lg:text-4xl">
                    "But my pain is still there?"
                  </h3>
                  
                </div> */}
              </div>
            </div>

            {/* Key Insight */}
            <div className="mt-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-6 sm:p-8 border border-primary/10">
  <div className="text-center max-w-2xl mx-auto">
    <h4 className="font-semibold text-foreground text-lg sm:text-2xl mb-2 sm:mb-3">
      Why does this happen?
    </h4>
    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed sm:leading-loose">
      Each treatment addresses symptoms, but without understanding the <strong>root cause</strong>, 
      you're stuck in an endless cycle of temporary fixes.
    </p>
  </div>
</div>

          </div>
        </div>
      </div>
    </section>;
};
export default TriedEverythingSection;