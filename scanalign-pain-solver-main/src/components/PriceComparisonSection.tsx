import { CheckCircle, XCircle, AlertCircle, Video } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const comparisonData = [
  {
    scanType: <span className="text-red-600 font-bold">X-RAY</span>,
    bodyCoverage: "Single area",
    radiation: "Medium",
    costPerScan: "£125",
    scansNeeded: <span className="text-red-600 font-bold">14 scans</span>,
    scansDetails: "(spine, pelvis, hips, knees, ankles, etc.)",
    totalCost: <span className="text-red-600 font-bold">£1,500+</span>,
    notes: "Time-consuming, multiple appointments, adds radiation exposure",
    icon: XCircle,
    iconColor: "text-destructive",
  },
  {
    scanType: <span className="text-red-600 font-bold">MRI</span>,
    bodyCoverage: "One area per scan",
    radiation: "Zero",
    costPerScan: "£300",
    scansNeeded: <span className="text-red-600 font-bold">14 scans</span>,
    scansDetails: "(spine, pelvis, hips, knees, legs, etc.)",
    totalCost: <span className="text-red-600 font-bold">£3,600+</span>,
    notes: "Expensive, slow, lying down, often uncomfortable",
    icon: XCircle,
    iconColor: "text-destructive",
  },
  {
    scanType: <span className="text-red-600 font-bold">CT</span>,
    bodyCoverage: "Targeted regions",
    radiation: "High",
    costPerScan: "£400",
    scansNeeded: <span className="text-red-600 font-bold">7 Scans</span>,
    scansDetails: "(spine, pelvis, hips, knees, etc.)",
    totalCost: <span className="text-red-600 font-bold">£2,800+</span>,
    notes: "High radiation, not suitable for repeat scans",
    icon: XCircle,
    iconColor: "text-destructive",
  },
  {
    scanType: "EOS (ScanAlign)",
    bodyCoverage: "Full skeletal body (in ONE scan)",
    radiation: "Ultra-low (≈90% less than X-ray)",
    costPerScan: "£1200",
    scansNeeded: "1 Scan",
    scansDetails: "(Whole Body Scan)",
    totalCost: "£1,200 total",
    notes: "Fast (2 minutes), one appointment, complete alignment captured",
    icon: CheckCircle,
    iconColor: "text-primary",
    highlight: true,
  },
];

const PriceComparisonSection = () => {
  return (
    <section
      id="pricing"
      className="scroll-mt-28 md:scroll-mt-32 lg:scroll-mt-24 pt-8 pb-12 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Compare the{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Options
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            See how EOS stacks up against traditional imaging methods
          </p>
        </div>

        {/* Cards */}
        {/* Mobile: 2 columns (keeps ordering -> row1: X-ray/MRI, row2: CT/EOS)
            Desktop: md=2 cols, xl=4 cols (as before) */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-4 mb-16">
          {comparisonData.map((scan, index) => {
            const isEOS = !!scan.highlight;
            const costLabel = isEOS ? "Cost For Scan" : "Cheapest Scan";
            return (
              <Card
                key={index}
                className={`relative overflow-hidden transition-all duration-700 group animate-fade-in hover-scale h-full ${
                  scan.highlight
                    ? "bg-gradient-primary text-white shadow-[0_0_40px_rgba(var(--primary-rgb),0.4)] scale-105 border-0 hover:shadow-[0_0_60px_rgba(var(--primary-rgb),0.6)]"
                    : "hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] bg-card border border-border/50 hover:-translate-y-2 hover:scale-105 hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.2)]"
                }`}
                style={{
                  animationDelay: `${index * 150}ms`,
                  animationFillMode: "both",
                }}
              >
                {scan.highlight && (
                  <div className="absolute top-0 right-0 bg-white text-primary text-xs font-bold px-4 py-2 rounded-bl-xl shadow-md">
                    BEST VALUE
                  </div>
                )}

                <CardHeader className="text-center pb-6 pt-8">
                  <div className="flex justify-center mb-4">
                    <div
                      className={`p-4 rounded-2xl transition-all duration-300 group-hover:scale-110 ${
                        scan.highlight
                          ? "bg-white/20 group-hover:bg-white/30"
                          : "bg-primary/10 group-hover:bg-primary/20 group-hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)]"
                      }`}
                    >
                      <scan.icon
                        className={`w-8 h-8 transition-all duration-300 ${
                          scan.highlight ? "text-white" : scan.iconColor
                        } group-hover:scale-110`}
                      />
                    </div>
                  </div>
                  <CardTitle
                    className={`text-xl font-bold ${
                      scan.highlight ? "text-white" : "text-foreground"
                    }`}
                  >
                    {scan.scanType}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-2 pb-8">
                  <div className="space-y-4">
                    <div className="text-center">
                      <p
                        className={`font-semibold text-sm mb-2 ${
                          scan.highlight ? "text-white/80" : "text-muted-foreground"
                        }`}
                      >
                        Body Coverage
                      </p>
                      <p
                        className={`font-medium text-lg ${
                          scan.highlight ? "text-white" : "text-foreground"
                        }`}
                      >
                        {scan.bodyCoverage}
                      </p>
                    </div>

                    <div className="text-center">
                      <p
                        className={`font-semibold text-sm mb-2 ${
                          scan.highlight ? "text-white/80" : "text-muted-foreground"
                        }`}
                      >
                        {costLabel}
                      </p>
                      <p
                        className={`font-medium text-lg ${
                          scan.highlight ? "text-white" : "text-foreground"
                        }`}
                      >
                        {scan.costPerScan}
                      </p>
                    </div>

                    <div className="text-center">
                      <p
                        className={`font-semibold text-sm mb-2 ${
                          scan.highlight ? "text-white/80" : "text-muted-foreground"
                        }`}
                      >
                        Scans Needed
                      </p>
                      <p
                        className={`font-medium text-lg ${
                          scan.highlight ? "text-white" : "text-foreground"
                        }`}
                      >
                        {scan.scansNeeded}
                      </p>
                      {scan.scansDetails && (
                        <p
                          className={`text-xs mt-1 ${
                            scan.highlight ? "text-white/70" : "text-muted-foreground"
                          }`}
                        >
                          {scan.scansDetails}
                        </p>
                      )}
                    </div>

                    <div className="text-center">
                      <p
                        className={`font-semibold text-sm mb-2 ${
                          scan.highlight ? "text-white/80" : "text-muted-foreground"
                        }`}
                      >
                        Total Cost for Full-Body
                      </p>
                      <p
                        className={`font-bold text-2xl ${
                          scan.highlight ? "text-white" : "text-primary"
                        }`}
                      >
                        {scan.totalCost}
                      </p>
                    </div>
                  </div>

                  {scan.highlight ? (
                    <a
                      href="https://app.iclosed.io/e/ScanAlign/scanalign1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div className="p-4 rounded-xl text-center bg-white/10 hover:bg-white/20 transition-all duration-300 cursor-pointer">
                        <p className="text-sm font-medium text-white/90">
                          The Superior Choice
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="p-4 rounded-xl text-center bg-muted/30">
                      <p className="text-sm font-medium text-muted-foreground">
                        {scan.notes}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Pricing details */}
        <div
          className="mt-20 text-center animate-fade-in max-w-4xl mx-auto"
          style={{ animationDelay: "1200ms", animationFillMode: "both" }}
        >
          <div className="bg-card rounded-3xl shadow-floating border border-border/50 p-12 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] transition-all duration-700 hover:scale-[1.02] group">
            <h3 className="text-3xl md:text-5xl font-bold mb-8 transition-colors duration-500">
              <span className="text-black">One scan.</span>{" "}
              <span className="text-primary">One price.</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 mb-12 items-center">
              {/* Left card */}
              <a
                href="https://app.iclosed.io/e/ScanAlign/scanalign1"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-gradient-section rounded-2xl p-8 border border-border/30 hover:shadow-floating hover:scale-105 transition-all duration-500 group/payment cursor-pointer">
                  <div className="text-3xl font-bold text-foreground mb-2 group-hover/payment:text-primary transition-colors duration-300">
                    £100
                  </div>
                  <div className="text-lg text-muted-foreground mb-4">
                    over 12 monthly instalments at{" "}
                    <span className="font-bold text-foreground">0% interest</span>
                  </div>
                  <div className="w-12 h-1 bg-primary rounded-full mx-auto group-hover/payment:w-20 transition-all duration-300" />
                </div>
              </a>

              {/* OR */}
              <div className="flex items-center justify-center">
                <div className="text-2xl font-bold text-primary animate-pulse">or</div>
              </div>

              {/* Right card */}
              <a
                href="https://app.iclosed.io/e/ScanAlign/scanalign1"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-green-100 rounded-2xl p-8 text-green-900 hover:shadow-[0_0_40px_rgba(34,197,94,0.4)] hover:scale-105 transition-all duration-500 group/single cursor-pointer">
                  <div className="text-3xl font-bold mb-2 text-green-800 group-hover/single:scale-110 transition-transform duration-300">
                    £1,200
                  </div>
                  <div className="text-lg text-green-700">as a single payment</div>
                  <div className="w-12 h-1 bg-green-600 rounded-full mx-auto mt-4 group-hover/single:w-20 group-hover/single:bg-green-700 transition-all duration-300" />
                </div>
              </a>
            </div>

            <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Note: This service is exclusively available to self-pay patients and is not covered by private medical insurance.
            </p>

            <div className="flex justify-center">
              <a
                href="https://app.iclosed.io/e/ScanAlign/scanalign1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button
                  className="bg-accent hover:bg-accent/90 text-white font-bold 
                 py-3 sm:py-4 px-6 sm:px-8 
                 text-sm sm:text-lg 
                 rounded-2xl shadow-lg hover:shadow-xl 
                 transition-all duration-300 hover:scale-105 
                 flex items-center gap-3 group/btn 
                 w-full sm:w-auto justify-center"
                >
                  <div className="bg-white/20 rounded-lg p-2 group-hover/btn:bg-white/30 transition-colors duration-300">
                    <Video className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm sm:text-lg">Free Video Consultation</span>
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default PriceComparisonSection;
