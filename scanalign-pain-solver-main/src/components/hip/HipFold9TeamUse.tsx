// src/components/hip/HipFold9TeamUse.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const bullets = [
  "Team decisions on partial data → EOS supplies common standing metrics.",
  "Therapy aims not linking to pain → EOS relates symptoms to alignment.",
  "Revision considered too early → EOS checks if mechanics match complaints.",
  "Unclear communication → EOS measurements standardise the conversation.",
];

const HipFold9TeamUse = () => {
  return (
    <section
      aria-labelledby="hip-f9-title"
      className="relative py-20 sm:py-24 lg:py-12 bg-muted"
    >
      {/* ✅ Consistent container width */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <SectionHeader
          label="How do surgeons and therapists use alignment information?"
          title="Shared data improves team decisions across your pathway."
        />

        {/* Main text */}
        <div className="mt-8 max-w-[1100px] space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
          <p>
            Hip replacement care often involves surgeons, radiologists, and physiotherapists. Abbreviations such as{" "}
            <strong>LDFA (lateral distal femoral angle)</strong> help them speak a common language about alignment.
            Without shared standing data, the plan may rely on best estimates for your posture and gait.
          </p>

          <p>
            A full-body weight-bearing <strong>EOS Scan</strong> in under 30 seconds, unstitched and non-magnified,
            provides measurements that each clinician can use to align decisions. That could mean fine-tuning rehab,
            confirming implant position under load, or planning revision only when indicated by mechanics and symptoms
            together.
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
            Talk to our specialist
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold9TeamUse;
