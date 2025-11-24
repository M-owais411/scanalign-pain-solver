import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type FAQItem = { question: string; answer: React.ReactNode };
type FAQSection = { title: string; items: FAQItem[] };

const faqSections: FAQSection[] = [
  {
    title: "What EOS Is & How It Works",
    items: [
      {
        question: "What is an EOS scan and how is it different from other scans?",
        answer: (
          <p>
            Think of EOS as a <strong>full-body truth-teller</strong>. Unlike MRI scans or X-rays that look at one part while you're lying down, EOS captures your entire skeleton while you’re standing, the way your body naturally functions. It’s 3D, fast, and uses <strong>10x less radiation</strong> than a standard X-ray.
          </p>
        ),
      },
      {
        question: "What does weight-bearing mean and why does it matter?",
        answer: (
          <p>
            It means you're scanned while standing upright. This matters because it shows how your body carries its weight, and real alignment problems and pain usually show up when you’re standing. Most scans don’t capture this because you’re lying down.
          </p>
        ),
      },
      {
        question: "How long does the actual scan take?",
        answer: (
          <p>
            The length of time standing in the scanner is around <strong>2 minutes</strong> from start to finish. There’s no tunnel and nothing claustrophobic, so it’s ideal for people who feel uncomfortable in tight spaces or those who have metallic or electronic implants that are not allowed in MRI.
          </p>
        ),
      },
      {
        question: "Why hasn’t my doctor heard about EOS before?",
        answer: (
          <>
            <p>
              EOS is widely used internationally but remains largely unknown in the UK due to NICE (National Institute for Health and Care Excellence) advice and high equipment costs. While doctors in the USA, Germany, Japan, and Australia routinely use EOS Imaging, NICE has not recommended its widespread adoption, as the scanner is currently not considered a cost-effective investment for broader NHS use, even though each scan gives significantly less radiation compared to standard X-rays. For this reason, many UK-based doctors are unfamiliar with the technology.
            </p>
            <p>
              <a href="https://www.nice.org.uk/guidance/dg1/chapter/6-Considerations" target="_blank" rel="noopener noreferrer">
                Learn more about NICE’s guidance
              </a>
            </p>
          </>
        ),
      },
    ],
  },
  {
    title: "What Does an EOS Scan Show?",
    items: [
      {
        question: "Does EOS show muscles, discs, or soft tissue?",
        answer: (
          <p>
            No, EOS is designed specifically to image your bones. It doesn’t show muscles or soft tissue like discs directly, but it can reveal misalignments in your skeleton that may be putting strain on those soft tissues. For instance, many people rely on heat patches for back pain, which may help short-term. But if the underlying problem is skeletal, such as poor alignment or posture, EOS can help uncover that root cause.
          </p>
        ),
      },
      {
        question: "Is it safe? Can I have more than one scan?",
        answer: (
          <p>
            Yes, EOS uses very low doses of X-ray radiation, less than a short-haul flight. For children, it uses a special setting that can have an even lower dose. This makes EOS much safer for regular check-ups or long-term monitoring.
          </p>
        ),
      },
      {
        question: "Is EOS suitable even if I’m not currently in pain?",
        answer: (
          <>
            <p>
              Yes, many people use it as a proactive check to identify misalignment before it causes issues. Knowing and addressing any misalignments in your skeleton while you’re healthy may prevent injuries in the future. EOS highlights any poor posture related to the skeleton.
            </p>
            <p>
              Start with a{" "}
              <a href="https://scanalign.co.uk/book-consultation" target="_blank" rel="noopener noreferrer">
                free video consultation
              </a>{" "}
              to see if an EOS scan is right for you.
            </p>
          </>
        ),
      },
      {
        question: "Can children have an EOS scan?",
        answer: (
          <p>
            Yes, EOS is often used for children and teenagers to monitor scoliosis (curvature of the spine) and leg length differences. For an initial assessment, especially before starting any potential scoliosis bracing, a full-body scan is usually recommended to create a clear baseline.
          </p>
        ),
      },
    ],
  },
  {
    title: "What EOS Can Reveal About Your Body",
    items: [
      {
        question: "My MRI was normal. Can EOS still help?",
        answer: (
          <p>
            Yes, EOS often shows what MRI scans and X-rays miss. MRI scans can miss abnormalities because your skeleton relaxes when lying down for the scan. This is why patients are sometimes told everything looks fine, even though the pain persists. EOS captures your skeleton while standing, showing your structure under normal load, revealing the root cause of pain.
          </p>
        ),
      },
      {
        question: "I’m claustrophobic. Is EOS an alternative to MRI scans?",
        answer: (
          <p>
            Yes. MRI scans pick up soft-tissue injuries, but EOS detects <strong>skeletal misalignment</strong>, which can be the root cause of those injuries. The results can show hidden imbalances that put strain on soft tissues. If the underlying problem is skeletal, such as poor alignment or posture, EOS can uncover it.
          </p>
        ),
      },
      {
        question: "Is this scan helpful if my pain comes and goes?",
        answer: (
          <p>
            Yes, EOS can detect early signs of misalignment, even if symptoms are inconsistent. It’s not just for chronic pain, it helps catch alignment issues early and prevent injuries later.
          </p>
        ),
      },
    ],
  },
  {
    title: "EOS and Chronic Pain",
    items: [
      {
        question: "What can EOS tell me about my pain?",
        answer: (
          <p>
            <strong>EOS shows why you have pain</strong> by revealing hidden imbalances in your bones, for example, a tilted pelvis (uneven hip bones), a difference in leg length, a rotated spine, or a curved spine such as scoliosis. Catching these issues can explain the true source of your discomfort.
          </p>
        ),
      },
      {
        question: "What makes EOS better than other scans for posture-related pain?",
        answer: (
          <p>
            It’s the only scan that captures your full-body alignment while standing, which is essential for diagnosing posture-related aches and pains.
          </p>
        ),
      },
      {
        question: "What if I’ve already tried everything else?",
        answer: (
          <>
            <p>
              Then EOS might be exactly what you need. Many patients come to us after exhausting all other routes and finally get the answers they’ve been looking for. The results can highlight skeletal misalignments that may strain your muscles, discs, and other soft tissues. If your pain stems from poor alignment or posture, EOS helps identify the root cause.
            </p>
            <p>
              Start with a{" "}
              <a href="https://scanalign.co.uk/book-consultation" target="_blank" rel="noopener noreferrer">
                free video consultation
              </a>{" "}
              to see if an EOS scan is right for you.
            </p>
          </>
        ),
      },
    ],
  },
  {
    title: "How EOS Supports Diagnosis & Treatment",
    items: [
      {
        question: "Will this help my physio or doctor treat me better?",
        answer: (
          <p>
            Yes, EOS gives them a clear, full-body map of your posture and alignment. This ensures treatment is accurate, tailored, and not based on guesswork.
          </p>
        ),
      },
      {
        question: "Can this help with designing better orthotics or insoles?",
        answer: (
          <p>
            Definitely. EOS provides exact measurements of <strong>leg length, rotation, and pelvic angles</strong>, vital data for podiatrists and orthotists designing custom orthotics.
          </p>
        ),
      },
      {
        question: "Can EOS be used after surgery?",
        answer: (
          <p>
            Yes, it’s often used post-operatively to check joint alignment, healing, or implant placement, particularly after hip, knee, or spinal surgery.
          </p>
        ),
      },
    ],
  },
  {
    title: "After Your Scan Results",
    items: [
      {
        question: "What happens after the scan?",
        answer: (
          <p>
            You’ll have a video consultation with a doctor who’ll explain everything clearly and suggest the next steps. If you need further care or referrals, we’ll guide you through them.
          </p>
        ),
      },
      {
        question: "Will I understand the results, or will it all be medical jargon?",
        answer: (
          <p>
            You’ll get a consultant radiologist report plus a 30+ page summary with <strong>clear diagrams and explanations</strong>, easy to understand and built to help you take action.
          </p>
        ),
      },
      {
        question: "Can EOS support long-term treatment planning?",
        answer: (
          <p>
            Yes, EOS is ideal for setting baselines, tracking changes, and adjusting treatment based on measurable data.
          </p>
        ),
      },
      {
        question: "",
        answer: (
          <p>
            Start with a{" "}
            <a href="https://scanalign.co.uk/book-consultation" target="_blank" rel="noopener noreferrer">
              free video consultation
            </a>{" "}
            to see if an EOS scan is right for you.
          </p>
        ),
      },
    ].filter(i => i.question || i.answer),
  },
  {
    title: "Comfort, Safety & Peace of Mind",
    items: [
      {
        question: "Will I feel claustrophobic?",
        answer: (
          <p>
            No, the EOS scan is done standing upright in an <strong>open scanner</strong>. Nothing is enclosed, and it’s over in minutes.
          </p>
        ),
      },
      {
        question: "What if I need a chaperone?",
        answer: (
          <p>
            No problem. Just let us know in advance during your video call with the EOS Specialist. All patients remain fully clothed in hospital gowns that cover front and back.
          </p>
        ),
      },
      {
        question: "What happens if something serious is found?",
        answer: (
          <p>
            You’ll be supported and guided on the next steps. We work with trusted consultants if further care is needed, and you can also be referred to your GP.
          </p>
        ),
      },
      {
        question: "Is the scan noisy or uncomfortable?",
        answer: (
          <p>
            The scanner makes a gentle whirling sound for about 2 minutes. You remain standing, and most people say it’s the easiest scan they’ve ever had.
          </p>
        ),
      },
      {
        question: "Will I be exposed to radiation?",
        answer: (
          <p>
            Yes, but at very low levels, <strong>far less than traditional X-rays</strong>, and safe for children.
          </p>
        ),
      },
    ],
  },
  {
    title: "Who Benefits Most from EOS?",
    items: [
      {
        question: "Is EOS only for athletes or serious conditions?",
        answer: (
          <p>
            Not at all. It’s valuable for anyone with unresolved pain, office workers, parents, teenagers, or anyone experiencing posture-related issues.
          </p>
        ),
      },
      {
        question: "Is this just for people with ongoing pain?",
        answer: (
          <p>
            EOS is also ideal for early detection, identifying misalignments before they become chronic. Addressing skeletal strain early can help prevent joint wear and tear.
          </p>
        ),
      },
      {
        question: "What if I’ve already had an MRI or X-ray?",
        answer: (
          <p>
            EOS shows details often missed by MRI or X-rays, especially how your body aligns while standing. It can reveal misalignments that strain muscles and joints.
          </p>
        ),
      },
      {
        question: "Do I need my GP to refer me for this scan?",
        answer: (
          <p>
            No. Adults (18+) can self-refer after a video consultation. For children aged 7 to 18, please visit the{" "}
            <a href="https://scanalign.co.uk/paediatrics" target="_blank" rel="noopener noreferrer">
              Paediatric section
            </a>
            .
          </p>
        ),
      },
      {
        question: "I work at a desk all day. Could this help me too?",
        answer: (
          <p>
            Yes. Poor posture from prolonged sitting is one of the most common issues EOS detects. Your results help specialists suggest posture corrections or ergonomic adjustments to reduce pain.
          </p>
        ),
      },
    ],
  },
  {
    title: "Booking, Payment & What to Expect",
    items: [
      {
        question: "Do I need a GP referral to book?",
        answer: (
          <p>
            No referral is required. You can self-refer and book directly after a free consultation. It’s fast, simple, and patient-led.
          </p>
        ),
      },
      {
        question: "Can you send my results to my GP or consultant?",
        answer: (
          <p>
            Yes, with your permission we’ll securely send your report to your healthcare provider and assist with referrals if needed.
          </p>
        ),
      },
      {
        question: "Do you accept private medical insurance?",
        answer: (
          <p>
            No, EOS scans through ScanAlign are <strong>self-pay only</strong>. This pathway is typically not covered by medical insurance, but you can check with your provider.
          </p>
        ),
      },
      {
        question: "How much does it cost?",
        answer: (
          <p>
            The full EOS scan package is <strong>£1,200</strong> or <strong>£100 per month over 12 months</strong>. This includes consultation, scan, radiologist report, summary, and a doctor-led review.
          </p>
        ),
      },
    ],
  },
];

const EOSFAQNested = () => {
  return (
    <section id="faqs" className="scroll-mt-28 md:scroll-mt-32 lg:scroll-mt-24 pt-8 pb-12 bg-[#EFF2F5]">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="bg-gradient-primary bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground">Everything about EOS, simplified.</p>
        </div>

        {/* H2-level accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqSections.map((section, i) => (
            <AccordionItem
              key={section.title}
              value={`section-${i}`}
              className="border border-border rounded-lg bg-card/50 backdrop-blur-sm px-2 sm:px-4"
            >
              <AccordionTrigger className="text-left hover:no-underline py-5">
                <span className="text-lg md:text-xl font-semibold">{section.title}</span>
              </AccordionTrigger>

              <AccordionContent className="pb-4">
                {/* H3-level accordion inside */}
                <Accordion type="multiple" className="space-y-3">
                  {section.items.map((item, j) => (
                    <AccordionItem
                      key={`${section.title}-${j}`}
                      value={`q-${i}-${j}`}
                      className="border border-border rounded-md bg-background px-4"
                    >
                      {item.question ? (
                        <AccordionTrigger className="text-left hover:no-underline py-4">
                          <span className="text-base md:text-lg font-medium">{item.question}</span>
                        </AccordionTrigger>
                      ) : null}
                      <AccordionContent className="pb-4 text-muted-foreground leading-relaxed text-base">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default EOSFAQNested;
