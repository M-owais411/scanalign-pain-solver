import { Network, Search, CheckCircle, Target, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const SystemicApproachSection = () => {
  return (
    <section className="pt-12 pb-6 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* CTA Section */}
          <div className="relative group">
            {/* Removed section background gradients, kept box styling */}
            <div className="relative text-center p-12 bg-gradient-to-r from-primary/20 via-white/80 to-secondary/20 rounded-3xl border border-primary/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-700 group-hover:shadow-2xl">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl">
                  <Search className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 group-hover:text-primary transition-colors duration-500">
                Ready to Find Your Root Cause?
              </h3>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Treat the cause, not just the symptoms. Start with a complete picture of what's really happening in your body.
              </p>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary 
                           hover:from-primary/90 hover:to-secondary/90 
                           text-white 
                           px-8 sm:px-12
                           py-3 sm:py-4 
                           text-base sm:text-lg 
                           rounded-xl shadow-xl hover:shadow-2xl 
                           transition-all duration-300 hover:scale-105 
                           w-full sm:w-auto"
                onClick={() => window.open('https://app.iclosed.io/e/ScanAlign/scanalign1', '_blank')}
              >
                Get Your Full Body Assessment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemicApproachSection;
