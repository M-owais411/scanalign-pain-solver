import React, { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";

const ThankYou = () => {
  useEffect(() => {
    // Load iClosed widget script
    const script = document.createElement("script");
    script.src = "https://app.iclosed.io/assets/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <HeroSectionPages title="Thank You" />
      
      <main className="flex-grow">
        <section className="py-16 px-4 bg-background">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">
              Thank you for booking your ScanAlign video consultation
            </h1>
            
            {/* Vimeo Video */}
            <div className="mb-12">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  src="https://player.vimeo.com/video/1101692154?badge=0&autopause=0&player_id=0&app_id=58479"
                  className="absolute top-0 left-0 w-full h-full"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  title="ScanAlign Video Consultation"
                />
              </div>
            </div>

            {/* iClosed Widget */}
            <div className="mb-8">
              <div 
                className="call-details-widget" 
                data-url="https://app.iclosed.io/embed" 
                style={{ width: "100%", height: "380px" }}
              />
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ThankYou;
