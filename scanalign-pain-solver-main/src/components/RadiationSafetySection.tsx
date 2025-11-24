import { Shield, Zap, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
const RadiationSafetySection = () => {
  const radiationData = [{
    category: "Background Radiation",
    description: "Natural radiation exposure in a single day",
    value: 8,
    unit: "mSv",
    color: "bg-muted",
    textColor: "text-muted-foreground"
  }, {
    category: "EOS Radiation",
    items: [{
      name: "Ultra-low-dose paediatric spine",
      value: 58,
      highlight: true
    }, {
      name: "Low-dose paediatric spine",
      value: 358,
      highlight: true
    }, {
      name: "Low-dose adult spine",
      value: 550,
      highlight: true
    }],
    color: "bg-primary/10",
    textColor: "text-primary"
  }, {
    category: "Traditional Scanners",
    items: [{
      name: "X-ray Spine examination",
      value: 1500
    }, {
      name: "CT (abdominal and hip joints)",
      value: 10000
    }],
    color: "bg-destructive/10",
    textColor: "text-destructive"
  }];
  return <div></div>;
};
export default RadiationSafetySection;