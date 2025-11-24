// src/components/hip/HipFold7WhenToImage.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const lines = [
  "Unsure if symptoms are hip or spine → EOS clarifies contributors in standing.",
  "Thinking about surgery timing → EOS adds alignment context to the decision.",
  "Concerned about leg length feel → EOS quantifies difference precisely.",
  "Reviewing persistent pain → EOS helps relate pain to measurable mechanics.",
];

const HipFold7WhenToImage = () => {
  return (
    <section
      aria-labelledby="hip-f7-title"
      className="relative bg-muted py-20 sm:py-24 lg:py-12"
    >
      {/* ✅ Container with same global width */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeader
          label="When should you consider imaging around hip replacement?"
          title="Use data before, during, and after the journey."
        />

        {/* Content */}
        <div className="mt-8 max-w-[1100px] space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
          <p>
            Consider additional imaging when you are weighing surgery, changing implants, or assessing recovery.
            Abbreviations like HKA (hip–knee–ankle, the full leg axis line) and MPTA (medial proximal tibial angle, the
            inward tilt of the shin top) are technical, but they indicate how the lower limbs line up under your pelvis.
            These details matter for gait, comfort, and long-term function.
          </p>
          <p>
            A full-body weight-bearing EOS Scan in under 30 seconds, unstitched and non-magnified, may reveal whether
            symptoms match alignment changes, or whether the focus should shift to rehabilitation, footwear, or referral
            to a specialist. It helps your team decide if further scans or clinic visits could add value.
          </p>

          {/* Bullet list */}
          <ul className="mt-4 space-y-3">
            {lines.map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                <span>{t}</span>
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
            See if this scan applies to you
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold7WhenToImage;
