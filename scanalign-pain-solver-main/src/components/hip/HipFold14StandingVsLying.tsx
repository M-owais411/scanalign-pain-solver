// src/components/hip/HipFold14StandingVsLying.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const points = [
  "Lying: relaxed tissues, altered pelvic tilt. Standing: true load path visible.",
  "Lying: leg length less obvious. Standing: functional difference measurable.",
  "Lying: local joint focus. Standing: whole chain for decision support.",
];

const HipFold14StandingVsLying = () => {
  return (
    <section
      aria-labelledby="hip-f14-title"
      className="relative py-20 sm:py-24 lg:py-12 bg-white"
    >
      {/* ✅ Consistent layout width */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          label="Standing vs lying-down"
          title="Your posture changes. Imaging should reflect that change."
        />

        {/* Body Content */}
        <div className="mt-8 max-w-[1100px] space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
          <p>
            When lying down, pelvic tilt and spinal curves may flatten. Standing brings out the real angles you use for
            walking and daily life. That’s why weight-bearing images can add context and accuracy to standard checks.
          </p>

          <ul className="mt-4 space-y-3">
            {points.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-10">
          <a
            href="https://app.iclosed.io/e/ScanAlign/scanalign1"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-white font-semibold text-sm sm:text-base shadow-md transition-all duration-300 hover:bg-accent/90 hover:shadow-lg"
          >
            Start my standing alignment check
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold14StandingVsLying;
