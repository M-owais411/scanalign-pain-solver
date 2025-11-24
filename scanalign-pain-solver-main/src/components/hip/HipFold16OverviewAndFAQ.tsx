"use client";

import { useState } from "react";
import SectionHeader from "@/components/hip/ui/SectionHeader";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "How can alignment affect hip replacement results?", a: "Alignment influences how loads pass from your spine to your hip and knee. Standing data can help explain pain, gait changes, or leg length feel after surgery without replacing other scans." },
  { q: "Is this different from a normal X-ray?", a: "Yes. An EOS Scan captures full-length, low-dose, standing images of your spine, pelvis, and legs together. Standard films are still important. The scans complement each other." },
  { q: "How long does the scan take?", a: "Image capture is in under 30 seconds while you stand. The full appointment includes safety checks and positioning, which your radiographer will guide you through." },
  { q: "Can this help before surgery?", a: "It can add alignment context for implant planning and limb length targets. Your surgeon decides how to use the data alongside clinical findings and other imaging." },
  { q: "What if I still have pain after surgery?", a: "Standing alignment data may show whether mechanics match symptoms, which can guide therapy, orthotics, or further specialist review if needed." },
  { q: "Is it safe?", a: "EOS uses ultra-low radiation compared with traditional full-length imaging. Your practitioner will confirm suitability under local radiation safety rules." },
  { q: "Do I still need MRI or other tests?", a: "Possibly. EOS does not replace MRI, CT, or ultrasound. Your team may combine tests to build a complete picture." },
];

const HipFold16OverviewAndFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleFAQ = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section aria-labelledby="hip-f16-title" className="relative bg-white py-20 sm:py-24 lg:py-12">
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* ===== OVERVIEW (left + full width text) ===== */}
        <div className="w-full text-left">
          <SectionHeader
            label="Overview"
            title="One page, all the context you need for hip replacement care."
            align="left"
          />

          {/* Make the copy span the full section width (inside the page container) */}
          <div className="mt-8 w-full max-w-none text-base sm:text-lg leading-relaxed text-slate-700 space-y-5">
            <p>
              Hip replacement is a major decision. Patients benefit when planning and review include the real-world posture
              used for standing and walking. That is where full-body weight-bearing alignment imaging can help. It provides
              numbers and pictures that relate symptoms and rehabilitation to measurable features such as pelvic tilt and leg
              length difference.
            </p>
            <p>
              This page explained how pre-operative planning, recovery review, and team communication may improve with shared
              alignment data. A full-body weight-bearing EOS Scan in under 30 seconds, unstitched, non-magnified, is designed
              to complement X-ray, MRI, and clinical assessment so your next step is chosen with confidence.
            </p>
          </div>

          <div className="mt-10 flex justify-start">
            <a
              href="https://app.iclosed.io/e/ScanAlign/scanalign1"
              className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-3 text-white font-semibold text-base shadow-md transition-all duration-300 hover:bg-accent/90 hover:shadow-lg"
            >
              Plan my EOS consultation
            </a>
          </div>
        </div>

        {/* ===== FAQ (centered) ===== */}
        <div className="mt-20 mx-auto max-w-3xl text-center">
          <SectionHeader
            label="FAQ"
            title="Common questions about EOS and hip replacement care"
            align="center"
          />

          <div className="mt-10 divide-y divide-slate-200 rounded-2xl bg-white shadow-sm overflow-hidden text-left">
            {faqs.map((faq, index) => (
              <div key={faq.q} className="px-6 py-5">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-slate-800">{faq.q}</h3>
                  <svg
                    className={`w-5 h-5 text-accent transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    openIndex === index ? "max-h-[300px] opacity-100 mt-3" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-slate-600 text-base leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HipFold16OverviewAndFAQ;
