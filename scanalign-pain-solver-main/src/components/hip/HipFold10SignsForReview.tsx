// src/components/hip/HipFold10SignsForReview.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const bullets = [
  "Pain without a clear reason → EOS checks hip, pelvis, and leg in one view.",
  "New gait changes → EOS quantifies limb line and pelvis level in standing.",
  "Fear of implant problem → EOS helps separate mechanics from other causes.",
  "Not sure who to see next → EOS assists targeted referral or therapy choice.",
];

const HipFold10SignsForReview = () => {
  return (
    <section
      aria-labelledby="hip-f10-title"
      className="relative py-20 sm:py-24 lg:py-12 bg-white"
    >
      {/* ✅ Consistent container width */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionHeader
          label="Signs you might need further review after hip replacement"
          title="Listen to your symptoms and check alignment if they persist."
        />

        {/* Content */}
        <div className="mt-8 max-w-[1100px] space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
          <p>
            If groin ache, lateral hip pain, or a new limp appears or continues, it could reflect component position, leg
            length, or muscle function. Terms like{" "}
            <strong>femorotibial angle</strong> describe how forces travel through the knee after your hip has changed,
            which may influence comfort.
          </p>

          <p>
            Adding a full-body weight-bearing <strong>EOS Scan</strong> in under 30 seconds, unstitched and
            non-magnified, can help confirm whether these symptoms match visible mechanics. This may prevent unnecessary
            steps and focus the plan on what helps most.
          </p>

          {/* Bullet list */}
          <ul className="mt-4 space-y-3">
            {bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA button */}
        <div className="mt-10">
          <a
            href="https://app.iclosed.io/e/ScanAlign/scanalign1"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-white font-semibold text-sm sm:text-base shadow-md transition-all duration-300 hover:bg-accent/90 hover:shadow-lg"
          >
            See if you meet the criteria
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold10SignsForReview;
