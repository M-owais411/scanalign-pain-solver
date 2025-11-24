import SectionHeader from "@/components/hip/ui/SectionHeader";

const bullets = [
  "Missed contributors in local hip films → EOS adds spine–pelvis–hip context.",
  "Pain without a clear cause → EOS provides weight-bearing mechanics to review.",
  "Limited view of leg length → EOS quantifies difference and pelvic tilt.",
  "Unsure if the implant position fits you → EOS maps your standing alignment.",
];

const HipFold5PainAfterSurgery = () => {
  return (
    <section className="relative bg-muted py-20 sm:py-24 lg:py-12">
      {/* ✅ Consistent container width */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 ">
        {/* Header */}
        <SectionHeader
          className="max-w-[1100px]"
          label="Why does hip replacement pain happen after surgery?"
          titleClassName="max-w-[1100px] leading-snug"
          title="Hidden alignment factors can influence recovery and comfort."
        />

        {/* Content */}
        <div className="mt-6 max-w-[1100px] text-slate-700 space-y-5 text-base sm:text-lg leading-relaxed">
          <p>
            Some patients feel ongoing pain after hip replacement because issues outside the hip joint contribute to
            symptoms. Examples include pelvic incidence (your built-in pelvic angle) and sacral slope (tilt of the top of
            your sacrum). These affect how loads pass through the spine, pelvis, and hips when standing. Traditional
            imaging often focuses on the operated hip in isolation, which may give an incomplete picture.
          </p>
          <p>
            A full-body weight-bearing EOS Scan in under 30 seconds, unstitched and non-magnified, adds visual data across
            the whole chain: spine, pelvis, hip, knee, and ankle. This can help your team relate symptoms to measurable
            alignment features, so the next step in recovery can be prioritised and monitored with more confidence.
          </p>
        </div>

        {/* Bullet Points */}
        <ul className="mt-8 max-w-[1100px] space-y-3 text-base sm:text-lg text-slate-700">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-[#2299BA]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-10">
          <a
            href="https://app.iclosed.io/e/ScanAlign/scanalign1"
            className="inline-flex items-center justify-center rounded-md bg-[#2299BA] hover:bg-[#1e89a7] px-6 py-3 text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-300"
          >
            Discuss your scan with our specialist
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold5PainAfterSurgery;
