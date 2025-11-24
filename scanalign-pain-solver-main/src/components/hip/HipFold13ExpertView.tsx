// src/components/hip/HipFold13ExpertView.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const takeaways = [
  "Takeaway: standing views may explain symptoms that seated or lying tests miss.",
  "Takeaway: shared measurements help surgeons and therapists coordinate care.",
];

const HipFold13ExpertView = () => {
  return (
    <section
      aria-labelledby="hip-f13-title"
      className="relative py-20 sm:py-24 lg:py-12 bg-muted"
    >
      {/* ✅ Consistent container width */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          label="What do experts say about hip replacement?"
          title="Balanced decisions come from both clinical assessment and standing alignment data."
        />

        {/* Body Content */}
        <div className="mt-8 max-w-[1100px] space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
          <p>
            Experts emphasise that good outcomes depend on the right indication, surgical technique, and rehabilitation.
            Weight-bearing imaging can add context by showing how your hip functions within your posture. This does not
            replace MRI or standard X-ray — it works alongside them to build a clearer, more holistic plan.
          </p>

          <ul className="mt-4 space-y-3">
            {takeaways.map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <div className="mt-10">
          <a
            href="https://app.iclosed.io/e/ScanAlign/scanalign1"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-white font-semibold text-sm sm:text-base shadow-md transition-all duration-300 hover:bg-accent/90 hover:shadow-lg"
          >
            See if you qualify for EOS alignment data
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold13ExpertView;
