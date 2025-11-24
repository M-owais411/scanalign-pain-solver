import { Video } from "lucide-react";
import GoogleReviewsBadge from "@/components/GoogleReviewsBadge";
import heroImage from "/public/lovable-uploads/hero.png";

const HeroSection = () => {
  return (
    <section id="hero" className="relative bg-white overflow-hidden py-10">
      <style>{`
        @keyframes floatBadge {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>

      <div className="container mx-auto px-2 sm:px-6 lg:px-8">
        {/* Mobile Version */}
        <div className="flex flex-col items-start text-left space-y-6 lg:hidden pt-16 px-4">
          <h1 className="font-bold leading-snug text-2xl sm:text-3xl pt-12">
            <span className="block mt-1 bg-gradient-primary bg-clip-text text-transparent text-5xl">
              3D Full body standing EOS Scan
            </span>
            <span className="block text-4xl">Reveals what's behind your pain</span>
          </h1>

          <div className="relative w-full max-w-sm mx-auto bg-transparent">
            <img
              src={heroImage}
              alt="EOS scanner showing full skeletal body scan of standing patient"
              className="h-auto rounded-xl sm:rounded-2xl w-full img-optimized"
              width="512"
              height="572"
              loading="eager"
              fetchPriority="high"
            />

            {/* <div
              className="absolute top-2 left-2 bg-white/95 backdrop-blur-md shadow-md rounded-xl px-3 py-1.5 text-center border border-slate-200 pointer-events-none"
              style={{ animation: "floatBadge 6s ease-in-out infinite" }}
            >
              <span className="block text-[13px] font-extrabold text-emerald-600 leading-4">Up to 90%</span>
              <span className="block text-[10px] text-slate-600 leading-3">Less Radiation</span>
            </div> */}

            {/* <div
              className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-md shadow-md rounded-xl px-3 py-1.5 text-center border border-slate-200 pointer-events-none"
              style={{ animation: "floatBadge 6s ease-in-out infinite", animationDelay: "0.9s" }}
            >
              <span className="block text-[13px] font-extrabold text-sky-600 leading-4">30 Sec</span>
              <span className="block text-[10px] text-slate-600 leading-3">Scan Time</span>
            </div> */}
          </div>

          <a
            href="https://app.iclosed.io/e/ScanAlign/scanalign1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-4 rounded-md shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] w-full justify-center"
          >
            <span className="inline-flex items-center justify-center rounded-lg bg-white/20 p-1.5">
              <Video className="w-4 h-4 text-white" />
            </span>
            <span className="text-sm">Free Video Consultation</span>
          </a>

          <div className="space-y-3 w-full">
            <GoogleReviewsBadge placeId="ChIJk427QhUbdkgR0zzZ3DmVXg0" />
            <div className="flex flex-wrap gap-2 text-xs">
           <span className="bg-blue-50 border px-3 py-1 rounded-full text-[#3FA3C1]">Nobel Prize Technology</span>
                <span className="bg-blue-50 border px-3 py-1 rounded-full text-[#3FA3C1]">Full Body Coverage</span>
                <span className="bg-blue-50 border px-3 py-1 rounded-full text-[#3FA3C1]">30 Sec Scan Time</span>
            </div>
          </div>
        </div>

        {/* Desktop Version */}
<div className="hidden lg:grid lg:grid-cols-2 lg:gap-20 items-center pt-16">
  <div className="space-y-6">
    <h1 className="font-bold leading-snug text-2xl sm:text-3xl pt-12 mb-8">
      <span className="block mt-1 bg-gradient-primary bg-clip-text text-transparent text-5xl">
        EOS Scan
      </span>
      <span className="block text-4xl">Reveals what's behind your pain</span>
    </h1>

    <a
      href="https://app.iclosed.io/e/ScanAlign/scanalign1"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-6 rounded-md shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
    >
      <span className="inline-flex items-center justify-center rounded-lg bg-white/20 p-2">
        <Video className="w-5 h-5 text-white" />
      </span>
      <span className="text-base">Free Video Consultation</span>
    </a>

    <div className="space-y-4">
      <GoogleReviewsBadge placeId="ChIJk427QhUbdkgR0zzZ3DmVXg0" />
      <div className="flex gap-3 text-sm">
        <span className="bg-blue-50 border px-3 py-1 rounded-full text-[#3FA3C1]">Nobel Prize Technology</span>
        <span className="bg-blue-50 border px-3 py-1 rounded-full text-[#3FA3C1]">Full Body Coverage</span>
        <span className="bg-blue-50 border px-3 py-1 rounded-full text-[#3FA3C1]">30 Sec Scan Time</span>
      </div>
    </div>
  </div>

  {/* Enlarged image only on desktop */}
  <div className="relative bg-transparent flex justify-center">
    <img
      src={heroImage}
      alt="EOS scanner showing full skeletal body scan of standing patient"
      className="mx-auto h-auto rounded-2xl w-[115%] max-w-[680px] xl:max-w-[720px] img-optimized transition-transform duration-700 hover:scale-[1.03]"
      width="512"
      height="572"
      loading="eager"
      fetchPriority="high"
    />
  </div>
</div>

      </div>
    </section>
  );
};

export default HeroSection;
