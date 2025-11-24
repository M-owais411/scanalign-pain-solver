// src/components/hip/HipFold11PrepAndExpect.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const steps = [
  "Very short standing time → images captured in under 30 seconds.",
  "Clear labels and diagrams → measures explained in plain terms.",
  "Whole-chain context → spine to ankles in one sitting.",
  "Next steps agreed → aligned to your goals and stage.",
];

const HipFold11PrepAndExpect = () => {
  return (
    <section
      aria-labelledby="hip-f11-title"
      className="relative py-20 sm:py-24 lg:py-12 bg-muted"
    >
      {/* ✅ Consistent container */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionHeader
          label="Preparing for your scan and what to expect"
          title="Simple, quick, and designed for real-life standing posture."
        />

        {/* Main content */}
        <div className="mt-8 max-w-[1100px] space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
          <p>
            On the day, you stand briefly in the scanner while two low-dose images are captured. Your report includes
            structured measures such as <strong>mechanical axis deviation</strong> and <strong>pelvic incidence</strong>.
            These are explained in plain English in your follow-up.
          </p>

          <p>
            The process is designed to be efficient and comfortable. A full-body weight-bearing{" "}
            <strong>EOS Scan</strong> in under 30 seconds, unstitched and non-magnified, provides the data. Your
            consultation focuses on what the findings could mean for your next step.
          </p>

          {/* Steps List */}
          <ul className="mt-4 space-y-3">
            {steps.map((s, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                <span>{s}</span>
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
            Plan my EOS consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold11PrepAndExpect;
