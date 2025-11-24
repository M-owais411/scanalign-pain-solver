import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";

const faqs = [
  {
    question: "Can someone talk me through what the report means in simple terms?",
    answer:
      "Certainly. At your video consultation with the doctor, your results will be explained in detail. As well as the standard report, you will receive a simplified version, which will be easy to understand for non-medical people.",
  },
  {
    question: "What are the next steps after getting my results?",
    answer:
      "The consultant radiologist report will detail as to whom he recommends should take over your care. As EOS imaging is largely unknown in the UK, the doctor will recommend specialists who know how to interpret EOS results. The doctor will write a referral letter/email to the specialist of your choice.",
  },
  {
    question: "Should I show these scans to my GP, physio, or consultant?",
    answer:
      "Yes, you can show your results to your GP or NHS physio. Our consultant Radiologist runs an online multidisciplinary meeting every other week should they have any questions.",
  },
  {
    question: "Can you help me understand if I need further scans or tests?",
    answer:
      "As EOS imaging is largely unknown in the UK, at your video consultation with the doctor, they will recommend specialists who know how to interpret EOS results. The doctor will write a referral letter/email to the specialist of your choice from that list.",
  },
  {
    question: "How do I get a second opinion if I’m still unsure?",
    answer:
      "All of our patients are encouraged to feel at ease by sharing their results with whichever specialists they see fit. Our doctor will act on the recommendations from our consultant Radiologist as to which specialist is best to be referred to for your treatment pathway according to your results.",
  },
  {
    question: "What kind of treatment options might be relevant now?",
    answer:
      "Treatment options will vary according to the results. Generally speaking, our patients are onward referred to either a Physiotherapist, Orthotists, or Orthopaedic consultant, or a combination of all three.",
  },
  {
    question: "Is it normal to feel emotional or confused after seeing the results?",
    answer:
      "We actually have found that our patients feel relieved after seeing the entire skeleton for the first time.",
  },
  {
    question: "Can I contact someone if I have a new symptom later?",
    answer:
      "Yes, you are entirely welcome to seek advice from other specialists should new symptoms arise.",
  },
  {
    question: "Do you offer follow-up scans in future if things change?",
    answer:
      "We do offer follow-up scans through the self referral pathway only after 12 months have passed. If you require imaging before 12 months from your last EOS scan with us, you will have to be referred for this by a GMC doctor or a registered healthcare professional.",
  },
  {
    question: "Will someone check in with me later on or am I on my own?",
    answer:
      "You are certainly not left on your own. You will be contacted 2 to 3 months after your scan to check on how you are progressing. After that, you are free to book a time to speak with our Patient Support at any time.",
  },
];

const FAQ: React.FC = () => {
  // first item open by default; -1 means none open
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? -1 : i)); // only one open at a time
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        <HeroSectionPages title="FAQs" />

        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
              Questions Our Patient Care Team Regularly Answers
            </h2>

            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {faqs.map((item, i) => {
                const isOpen = openIndex === i;
                const panelId = `faq-panel-${i}`;
                const buttonId = `faq-button-${i}`;

                return (
                  <div key={i} className="p-4 md:p-6">
                    <button
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      className="w-full flex items-start justify-between gap-4 text-left"
                    >
                      <span className="text-lg font-semibold mb-2"
  style={{ color: "#219ABC" }}>
                        {item.question}
                      </span>

                      {/* plus/minus icon */}
                      <span
                        className={`mt-1 inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-300 text-slate-600 transition-transform ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        aria-hidden="true"
                      >
                        {/* a simple + that rotates to × */}
                        <svg viewBox="0 0 24 24" className="h-4 w-4">
                          <path
                            d="M12 5v14M5 12h14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-[1000px] mt-3" : "max-h-0"
                      }`}
                    >
                      <p className="text-slate-700 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
