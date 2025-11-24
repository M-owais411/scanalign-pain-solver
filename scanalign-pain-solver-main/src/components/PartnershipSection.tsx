import { Shield, Award, MapPin, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import harleyStreetLogo from "@/assets/hsh.png";

const PartnershipSection = () => {
  const partnershipBenefits = [
    {
      icon: Shield,
      title: "World-Class Standards",
      description:
        "Access to the highest medical standards and protocols in private healthcare",
    },
    {
      icon: Award,
      title: "Expert Medical Team",
      description:
        "Collaboration with renowned specialists and radiologists",
    },
    {
      icon: MapPin,
      title: "Central London Location",
      description:
        "Conveniently located in the heart of medical excellence",
    },
    {
      icon: Users,
      title: "Comprehensive Care",
      description:
        "Seamless integration with specialist treatment pathways",
    },
  ];

  return (
    <section className="pt-0  pb-12 bg-white from-background via-background/95 to-secondary/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/3 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Partnership Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-8 mb-8">
            <img
              src="/lovable-uploads/ScanAlign.png"
              alt="ScanAlign Logo"
              className="h-7 w-auto img-optimized"
              width="150"
              height="31"
              loading="lazy"
            />
            <div className="w-px h-8 bg-border"></div>
            <img
              src={harleyStreetLogo}
              alt="Harley Street Hospital Logo"
              className="h-7 w-auto img-optimized"
              width="112"
              height="27"
              loading="lazy"
            />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-2">
            In Partnership with{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Harley Street Hospital
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We're proud to partner with The Harley Street Hospital, bringing
            together cutting-edge EOS imaging technology with world-renowned
            medical excellence in the heart of London's prestigious medical
            district.
          </p>
        </div>

        {/* Partnership Benefits */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {partnershipBenefits.map((benefit, index) => (
            <Card
              key={index}
              className="
                group transition-all duration-300 animate-fade-in
                rounded-2xl border border-border
                bg-gradient-to-r from-primary/5 to-primary/10
                hover:border-primary/40 hover:shadow-md
                md:rounded-xl md:bg-none md:hover:shadow-lg md:hover:scale-105
              "
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-5 md:p-6">
                <div className="flex items-center gap-4 md:flex-col md:items-center">
                  <div className="shrink-0 p-3 rounded-full bg-primary/20 md:p-4 md:bg-primary/10">
                    <benefit.icon className="w-6 h-6 text-primary md:w-8 md:h-8" />
                  </div>

                  <div className="min-w-0 text-left md:text-center">
                    <h3 className="font-bold text-lg leading-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground truncate sm:whitespace-normal">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partnership Details */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className="animate-fade-in"
            style={{ animationDelay: "400ms" }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Why This Partnership Matters
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">
                    Unmatched Expertise
                  </h4>
                  <p className="text-muted-foreground">
                    The Harley Street Hospital has been at the forefront of
                    private healthcare for decades, ensuring your EOS scan is
                    interpreted by the most experienced medical professionals.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">
                    Seamless Care Pathway
                  </h4>
                  <p className="text-muted-foreground">
                    From diagnosis to treatment, our partnership ensures you
                    have access to a complete range of specialist services and
                    treatment options under one trusted roof.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">
                    Quality Assurance
                  </h4>
                  <p className="text-muted-foreground">
                    Every scan follows the hospital's rigorous quality standards
                    and protocols, giving you confidence in the accuracy and
                    reliability of your results.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="animate-fade-in"
            style={{ animationDelay: "600ms" }}
          >
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <div className="p-4 bg-primary/20 rounded-full w-fit mx-auto">
                    <Shield className="w-12 h-12 text-primary" />
                  </div>

                  <h4 className="text-2xl font-bold">
                    Trusted Healthcare Excellence
                  </h4>

                  <p className="text-muted-foreground leading-relaxed">
                    Located in London's world-famous medical district, The
                    Harley Street Hospital represents the pinnacle of private
                    healthcare excellence. Our partnership ensures you receive
                    the same level of care trusted by patients worldwide.
                  </p>

                  <div className="pt-4 border-t border-border/50">
                    <p className="text-sm text-muted-foreground italic">
                      "Where advanced imaging meets world-class medical
                      expertise"
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipSection;
