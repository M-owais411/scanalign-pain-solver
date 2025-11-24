import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTAButton from '@/components/CTAButton';
import HeroSectionPages from "@/components/HeroSectionPages";

// Image
import paediatricsImg from '@/assets/Paediatrics.jpg';

const Paediatrics = () => {
  // Helper to support Next/Vite image imports
  const imgSrc = (img: any) => (typeof img === 'string' ? img : img?.src ?? '');

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <Header />

      {/* Main */}
      <main className="flex-grow">
        {/* HERO */}
       <HeroSectionPages />  {/* no imports, no props */}
        {/* …rest of page… */}

        {/* INTRO — two columns */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              {/* Text */}
              <div className="space-y-4 text-slate-700">
                <p>
                  At <strong>ScanAlign</strong>, we put your child’s well-being at
                  the heart of every decision. Only after reviewing consultation
                  results will we recommend a full-body EOS scan if it is the
                  right next step. Our goal is to provide the highest standard of
                  care, built on trust and sound medical judgement.
                </p>
                <p>
                  Whether your child is suffering from chronic back, hip, or knee
                  pains, EOS imaging may be the safest way to assess the whole
                  skeleton — including scoliosis or leg length discrepancies.
                </p>
                <p>
                  However, due to the nature of this scan, we are legally bound to
                  ensure that younger patients fully understand the reasons for
                  undertaking an EOS scan. We therefore set an age restriction for
                  self-referral pathways.
                </p>
                <p>
                  Young patients may still be eligible by being referred through
                  one of our doctors. Please contact us to find your local EOS
                  scan referring doctor.
                </p>
              </div>

              {/* Image */}
              <div className="relative">
                <img
                  src={imgSrc(paediatricsImg)}
                  alt="Child with doctor consultation"
                  className="w-full rounded-2xl shadow-lg object-cover"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-black/5" />
              </div>
            </div>
          </div>
        </section>

        {/* DUTY OF CARE */}
        <section className="py-12 md:py-16 lg:py-20 bg-slate-50">
          <div className="container mx-auto px-6 lg:px-10 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Our Duty of Care
            </h2>
            <p className="text-slate-700 leading-relaxed">
              We only proceed with a scan when it is suitable for the patient and
              all eligibility criteria are met. This is a matter of clinical
              responsibility and ethics, not convenience. If a different test
              would better answer the clinical question, we will guide you
              accordingly.
            </p>
          </div>
        </section>

        {/* WHY CHILDREN CANNOT SELF-REFER */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-10 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Why Children Cannot Self-Refer
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Our self-referral pathway is designed for adults only. For anyone
              under 18, a clinician must assess suitability and make the referral.
              EOS uses ultra-low dose x-ray to create detailed images. Although
              the dose is very small, paediatric cases still require a doctor’s
              referral to safeguard safety and appropriateness.
            </p>
          </div>
        </section>

        {/* WHO CAN REFER */}
        <section className="py-12 md:py-16 lg:py-20 bg-slate-50">
          <div className="container mx-auto px-6 lg:px-10 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Who Can Refer Your Child
            </h2>
            <ul className="list-disc pl-6 text-slate-700 space-y-2">
              <li>General Practitioner, including online GP services</li>
              <li>
                Consultant Orthopaedic or Spinal Surgeon, including Paediatric
                Orthopaedics
              </li>
              <li>Paediatric Physiotherapists</li>
            </ul>
            <p className="text-slate-700 leading-relaxed">
              If you don’t currently have a referrer, you can book an appointment
              with an online GP who can review your child’s case and, where
              appropriate, provide a referral.
            </p>
          </div>
        </section>

        {/* HOW TO ARRANGE */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-10 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              How to Arrange a Paediatric EOS Scan
            </h2>
            <ol className="list-decimal pl-6 text-slate-700 space-y-2">
              <li>Book an appointment with your GP or an online GP.</li>
              <li>
                Ask them to refer for a paediatric EOS full-body scan if
                clinically appropriate.
              </li>
              <li>
                Once we receive the referral, we will get in touch with you to
                arrange the scan.
              </li>
            </ol>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center py-12 md:py-16">
          <CTAButton />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Paediatrics;
