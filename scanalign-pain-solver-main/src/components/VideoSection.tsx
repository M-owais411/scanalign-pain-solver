import { Play, Award, Users, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useCallback } from "react";

const THUMBNAIL_URL = "./lovable-uploads/adonis-thumbnail.jpg";

const VideoSection = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const handlePlayClick = useCallback(() => {
    setIsVideoLoaded(true);
  }, []);

  return (
    <section
      id="video"
      className="bg-white from-background via-background/95 to-secondary/20 relative overflow-hidden pt-4 pb-12"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/5" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-accent/3 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-3 md:mb-6">
            From Pain,{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              To Relief
            </span>
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Adonis’s Story: from daily pain to life-changing clarity
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12 items-start">
          {/* Main Video Player */}
          <div className="lg:col-span-2 animate-fade-in">
            <div className="relative group h-full">
              <div
                className="
                  bg-gradient-to-br from-card to-card/80 
                  rounded-3xl 
                  p-2 md:p-8 
                  transition-all duration-500 
                  hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] 
                  hover:scale-[1.02] 
                  h-full flex flex-col
                  border border-border/50 hover:border-primary/30
                  max-md:border-none max-md:shadow-none max-md:bg-transparent
                "
              >
                {/* Video Area */}
                <div className="relative aspect-video rounded-2xl overflow-hidden flex-1">
                  {!isVideoLoaded ? (
                    <button
                      type="button"
                      onClick={handlePlayClick}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") handlePlayClick();
                      }}
                      className="group relative w-full h-full cursor-pointer"
                      aria-label="Play video: Adonis's Story"
                    >
                      <img
                        src={THUMBNAIL_URL}
                        alt="Adonis's Story – video thumbnail"
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="eager"
                        fetchPriority="high"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/90 hover:bg-white rounded-full p-6 transition-all duration-300 group-hover:scale-110 shadow-2xl">
                          <Play className="w-8 h-8 text-slate-900 ml-1" fill="currentColor" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <h4 className="font-semibold text-lg">Adonis's Story</h4>
                        <p className="text-sm text-white/80">Click to play video</p>
                      </div>
                    </button>
                  ) : (
                    <div style={{ padding: "56.25% 0 0 0", position: "relative" }}>
                    <iframe
  src="https://player.vimeo.com/video/1101691969?badge=0&app_id=58479&autoplay=1&muted=1&autopause=0&playsinline=1"
  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
  // remove loading="lazy" to avoid delaying autoplay
  frameBorder="0"
  referrerPolicy="strict-origin-when-cross-origin"
  style={{ position:"absolute", top:0, left:0, width:"100%", height:"100%" }}
  title="Adonis Video Testimonial - ScanAlign"
/>

                    </div>
                  )}
                </div>

                {/* Video Description */}
                <div className="hidden sm:block mt-4 md:mt-6 space-y-2 md:space-y-4">
                  <h4 className="text-lg md:text-xl font-bold text-foreground">
                    Years of searching for answers
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    In this powerful testimonial, Adonis shares how chronic pain affected every aspect of his life and
                    how EOS scanning provided the precise diagnosis that led to his successful treatment and recovery.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Video Stats & Features */}
          <div className="flex flex-col h-full animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div
              className="
                from-card to-card/80 
                rounded-3xl 
                p-2 md:p-8 
                transition-all duration-500 
                hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] 
                h-full flex flex-col
                border border-border/50 hover:border-primary/30 
                max-md:border-none max-md:shadow-none max-md:bg-transparent
              "
            >
              {/* Stats Cards */}
<div className="grid gap-4 md:gap-6 md:mb-8 flex-1">
  <h2 className="text-center font-bold text-2xl md:text-2xl mb-2">
    His Results After the Scan
  </h2>

                {/* Card 1 */}
                <Card className="bg-gradient-to-br from-green-500/5 to-green-600/10 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:shadow-md group rounded-xl">
                  <CardContent className="p-5 md:p-6">
                    <div className="flex flex-row md:flex-col items-center md:items-center gap-4 md:gap-3 text-left md:text-center">
                      <div className="p-3 bg-green-500/15 rounded-full flex items-center justify-center group-hover:bg-green-500/25 transition-colors duration-300">
                        <Clock className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg md:text-2xl text-foreground mb-1">1 Month</h4>
                        <p className="text-sm text-muted-foreground">EOS scan to Adonis’s full recovery</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Card 2 */}
                <Card className="bg-gradient-to-br from-green-500/5 to-green-600/10 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:shadow-md group rounded-xl">
                  <CardContent className="p-5 md:p-6">
                    <div className="flex flex-row md:flex-col items-center md:items-center gap-4 md:gap-3 text-left md:text-center">
                      <div className="p-3 bg-green-500/15 rounded-full flex items-center justify-center group-hover:bg-green-500/25 transition-colors duration-300">
                        <Award className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg md:text-2xl text-foreground mb-1">100%</h4>
                        <p className="text-sm text-muted-foreground">Adonis's return to active lifestyle</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Card 3 */}
                <Card className="bg-gradient-to-br from-green-500/5 to-green-600/10 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:shadow-md group rounded-xl">
                  <CardContent className="p-5 md:p-6">
                    <div className="flex flex-row md:flex-col items-center md:items-center gap-4 md:gap-3 text-left md:text-center">
                      <div className="p-3 bg-green-500/15 rounded-full flex items-center justify-center group-hover:bg-green-500/25 transition-colors duration-300">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg md:text-2xl text-foreground mb-1">Life Changed</h4>
                        <p className="text-sm text-muted-foreground">Totally pain-free Adonis</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center animate-fade-in" style={{ animationDelay: "400ms" }}>
          <div className="bg-gradient-primary p-6 md:p-8 rounded-3xl text-white hover:shadow-[0_0_50px_rgba(var(--primary-rgb),0.4)] transition-all duration-500 hover:scale-105 group max-w-4xl mx-auto">
            <h3 className="text-xl md:text-3xl font-bold mb-3 md:mb-4">Could EOS Change Your Life Too?</h3>
            <p className="text-white/90 mb-5 md:mb-6 max-w-2xl mx-auto">
              Like Adonis, you deserve accurate answers and effective treatment. Book your consultation today and start
              your journey and live back the life you love.
            </p>
            <a
              href="https://app.iclosed.io/e/ScanAlign/scanalign1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-8 sm:px-12 py-3 sm:py-4 text-base sm:text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                onClick={() => window.open('https://app.iclosed.io/e/ScanAlign/scanalign1', '_blank')}
              >
                Get Your Full Body Assessment
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
