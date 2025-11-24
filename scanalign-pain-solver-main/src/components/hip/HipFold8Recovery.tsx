// src/components/hip/HipFold8Recovery.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const points = [
  "Pain despite stable X-ray → EOS evaluates full chain mechanics in standing.",
  "Limp that will not settle → EOS checks pelvis level and knee alignment.",
  "Doubt about leg length feel → EOS measures functional difference precisely.",
  "Unsure which therapy next → EOS helps target the most useful next step.",
];

const HipFold8Recovery = () => {
  return (
    <section
      aria-labelledby="hip-f8-title"
      className="relative bg-white py-20 sm:py-24 lg:py-12"
    >
      {/* ✅ Container with unified site width */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionHeader
          label="What does recovery involve after hip replacement?"
          title="Rehab works best when alignment progress is visible."
        />

        {/* Text content */}
        <div className="mt-8 max-w-[1100px] space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
          <p>
            Recovery steps usually include wound care, graded mobility, and physiotherapy. However, if pelvic obliquity
            (one side of the pelvis higher than the other) or spinal imbalance persists, your walking pattern might not
            feel right. Standard post-operative checks confirm implant status, but may not fully explain gait or comfort.
          </p>

          <p>
            By adding a full-body weight-bearing EOS Scan in under 30 seconds, unstitched and non-magnified, your team can
            see whether leg length, pelvis level, and knee-to-ankle line are trending in the right direction. That may
            guide adjustments in rehab, insoles, or specialist referral to keep recovery moving.
          </p>

          {/* Bullet points */}
          <ul className="mt-4 space-y-3">
            {points.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                <span>{p}</span>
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
            Check recovery with EOS data
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold8Recovery;
