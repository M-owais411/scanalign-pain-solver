import { Video } from "lucide-react";
import GoogleReviewsBadge from "../GoogleReviewsBadge";
import heroImage from "/public/lovable-uploads/hero.png";

const HipFold1Intro = () => {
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
          {/* New eyebrow + headline + subcopy */}
          <p className="tracking-wide uppercase text-sm font-semibold text-[#6AA5BD]">
            Hip Replacement — Diagnosis & Recovery
          </p>
          <h1 className="font-extrabold leading-snug text-3xl sm:text-4xl">
            Are you planning or recovering from hip replacement, and could{" "}
            <span className="text-[#3FA3C1]">imaging</span> change your next step?
          </h1>
          <p className="text-slate-600 text-base">
            Specialist-led clarity that adds confidence at every stage of hip replacement care.
          </p>

          <div className="relative w-full max-w-sm mx-auto bg-transparent">
            <img
              src={heroImage}
              alt="EOS scanner showing full skeletal body scan of standing patient"
              className="h-auto rounded-xl sm:rounded-2xl w-full img-optimized"
              width="512"
              height="572"
              loading="eager"
            />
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
        <div className="hidden lg:grid lg:grid-cols-2 lg:gap-0 items-center pt-16">
          <div className="space-y-6">
            {/* New eyebrow + headline + subcopy */}
            <p className="tracking-wide uppercase text-sm font-semibold text-[#6AA5BD]">
              Hip Replacement — Diagnosis & Recovery
            </p>
            <h1 className="font-extrabold leading-none text-5xl mb-2">
  Are you planning or recovering from hip replacement, and could{" "}
  <span className="text-[#3FA3C1]">imaging</span> change your next step?
</h1>

            <p className="text-slate-600 text-lg">
              Specialist-led clarity that adds confidence at every stage of hip replacement care.
            </p>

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
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HipFold1Intro;
