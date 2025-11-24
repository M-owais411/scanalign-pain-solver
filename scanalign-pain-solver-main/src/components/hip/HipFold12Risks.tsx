// src/components/hip/HipFold12Risks.tsx
import SectionHeader from "@/components/hip/ui/SectionHeader";

const items = [
  "Infection and clots are medical risks managed by your care team.",
  "Dislocation risk may relate to component position and soft tissues.",
  "Perceived leg length difference can affect gait and comfort.",
  "Alignment imbalance may contribute to uneven loading.",
];

const HipFold12Risks = () => {
  return (
    <section
      aria-labelledby="hip-f12-title"
      className="relative py-20 sm:py-24 lg:py-12 bg-white"
    >
      {/* ✅ Consistent container */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeader
          label="What are the risks of hip replacement?"
          title="Understand possible complications and how alignment insight can help."
        />

        {/* Body content */}
        <div className="mt-8 max-w-[1100px] space-y-5 text-base sm:text-lg leading-relaxed text-slate-700">
          <p>
            Hip replacement carries general surgical risks such as infection, blood clots, and dislocation. There are
            also alignment-related issues that may affect comfort and function. Pelvic tilt and leg length difference can
            influence balance and how secure the joint feels. These factors vary by patient and often change with posture.
          </p>

          <p>
            Adding whole-body weight-bearing alignment data may help the team predict and mitigate certain risks. When
            symptoms arise, seeing the standing relationship between spine, pelvis, and limbs can point to practical
            actions such as targeted physiotherapy, footwear change, or, where indicated, further specialist review.
          </p>

          {/* Bullet points */}
          <ul className="mt-4 space-y-3">
            {items.map((it, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                <span>{it}</span>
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
            Check if an EOS Scan fits your case
          </a>
        </div>
      </div>
    </section>
  );
};

export default HipFold12Risks;
