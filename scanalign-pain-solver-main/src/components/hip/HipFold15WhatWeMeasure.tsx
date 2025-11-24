// src/components/hip/HipFold15WhatWeMeasure.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const measures = [
  "HKA: hip–knee–ankle axis line across the leg.",
  "Pelvic incidence: your built-in pelvic angle.",
  "Sacral slope: the tilt of the top of your sacrum.",
  "Pelvic obliquity: one side of the pelvis higher than the other.",
  "Leg length difference: measured from pelvis to ankle.",
  "Mechanical axis deviation: how your weight line shifts from the centre.",
  "Cup and stem alignment in standing views where appropriate.",
];

const HipFold15WhatWeMeasure = () => {
  return (
    <section
      aria-labelledby="hip-f15-title"
      className="relative py-20 sm:py-24 lg:py-12 bg-muted"
    >
      {/* ✅ Consistent layout width */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          label="What we measure"
          title="Clear numbers that link symptoms to real-world alignment."
        />

        {/* Bullet list */}
        <ul className="mt-8 space-y-4 text-base sm:text-lg leading-relaxed text-slate-700 max-w-[1100px]">
          {measures.map((m, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
              <span>{m}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-10">
          <a
            href="https://app.iclosed.io/e/ScanAlign/scanalign1"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-white font-semibold text-sm sm:text-base shadow-md transition-all duration-300 hover:bg-accent/90 hover:shadow-lg"
          >
            Check if these measures could help you
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold15WhatWeMeasure;
