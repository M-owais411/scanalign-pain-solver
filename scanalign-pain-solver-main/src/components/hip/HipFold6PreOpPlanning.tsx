// src/components/hip/HipFold6PreOpPlanning.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const bullets = [
  "Limited data on pelvic tilt → EOS shows tilt and sacral slope in standing.",
  "Cup position planned without global view → EOS helps align to your posture.",
  "Risk of perceived leg length change → EOS supports accurate pre-op targets.",
  "Unclear hip–spine relationship → EOS gives the standing chain in one view.",
];

const HipFold6PreOpPlanning = () => {
  return (
    <section
      aria-labelledby="hip-f6-title"
      className="relative bg-white  py-20 sm:py-24 lg:py-12"
    >
      {/* ✅ Use the same site-wide container width */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header: small label + big title */}
        <SectionHeader
          label="How is hip replacement planned before surgery?"
          title="Plan with standing alignment, not only local joint images."
        />

        {/* Copy block */}
        <div className="mt-6 max-w-[1100px] space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
          <p>
            Pre-operative planning considers implant size, position, and limb length, but pelvic rotation (your pelvis
            turning around its axis) and global balance can change on standing compared to lying down. Lying imaging or
            single-joint views may miss how your spine interacts with the pelvis and hips during daily activities. This
            could leave gaps in predicting stability, impingement risk, and leg length feeling.
          </p>
          <p>
            By adding a full-body weight-bearing EOS Scan in under 30 seconds, unstitched and non-magnified, your team sees
            the real-world posture and alignment they will operate into. That added information may help choose components,
            plan cup and stem orientation, and set leg length targets that suit your unique standing balance.
          </p>

          {/* Bullets */}
          <ul className="mt-2 space-y-3">
            {bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                <span>{b}</span>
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
            Plan my hip consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold6PreOpPlanning;
