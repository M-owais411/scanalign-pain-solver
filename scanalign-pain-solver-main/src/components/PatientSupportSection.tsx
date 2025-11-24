import { HeartHandshake, Users, FileText, TrendingUp, Baby, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
const supportFeatures = [{
  icon: Users,
  title: "Radiologist Guidance",
  description: "Expert interpretation of your scans by qualified radiologists"
}, {
  icon: FileText,
  title: "Second Opinions",
  description: "Additional professional insights when you need them most"
}, {
  icon: HeartHandshake,
  title: "Specialist Referrals",
  description: "Direct connections to the right specialists for your condition"
}, {
  icon: TrendingUp,
  title: "Long-term Monitoring",
  description: "Track changes and progress over time with follow-up scans"
}];
const safetyPoints = [{
  icon: Shield,
  title: "No GP Referral Needed",
  description: "Adults can self-refer directly to our service"
}, {
  icon: Baby,
  title: "Safe for Children",
  description: "Ultra-low radiation makes it safe for pediatric patients"
}, {
  icon: Shield,
  title: "Lower Than Flight Radiation",
  description: "Less radiation exposure than a short international flight"
}];
const PatientSupportSection = () => {
  return (
    <section className="py-section bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Ongoing Patient Support
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're with you every step of your health journey
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-8 text-foreground">Support Services</h3>
              <div className="grid gap-6">
                {supportFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 bg-primary/10 rounded-lg">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                            <p className="text-muted-foreground">{feature.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-8 text-foreground">Safety & Access</h3>
              <div className="grid gap-6">
                {safetyPoints.map((point, index) => {
                  const Icon = point.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 bg-accent/10 rounded-lg">
                            <Icon className="w-6 h-6 text-accent" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">{point.title}</h4>
                            <p className="text-muted-foreground">{point.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default PatientSupportSection;