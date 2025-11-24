import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTAButton from '@/components/CTAButton';
import HeroSectionPages from "@/components/HeroSectionPages";

// Images
import heroimg from '@/assets/hero.webp';
import introImg from '@/assets/eligibility.jpg';

// Icons (react-icons)
import { FaBaby, FaUser, FaWeight, FaUserInjured, FaFlag } from 'react-icons/fa';

const Eligibility = () => {
  // Supports Next (module objects) and Vite (string paths)
  const imgSrc = (img: any) => (typeof img === 'string' ? img : img?.src ?? '');

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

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
                  At <strong>ScanAlign</strong>, we made a promise to you that we would only go ahead
                  with the full-body EOS scan if you are eligible, and that the scan was right for you.
                </p>
                <p>It is for this reason you have been directed by our team to this page.</p>
                <p>
                  Below are listed some of the reasons why you may not have been eligible for the scan.
                  Some things are temporary restrictions, and for others you may need to ask your doctor
                  to refer you for a scan.
                </p>
                <p>
                  Please see the list below to understand how to have the scan if you are still interested.
                </p>
              </div>

              {/* Image */}
              <div className="relative">
                <img
                  src={imgSrc(introImg)}
                  alt="Clinical review before EOS imaging"
                  className="w-full rounded-2xl shadow-lg object-cover"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-black/5" />
              </div>
            </div>
          </div>
        </section>

        {/* ELIGIBILITY CARDS */}
        <section className="pb-12 md:pb-16 lg:pb-20">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">

              {/* Pregnancy */}
              <article className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-4">
                  <div className="shrink-0">
                    <FaBaby className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900">Pregnancy</h3>
                    <p className="mt-3 text-slate-700 leading-relaxed">
                      Due to the (albeit very low) x-ray radiation used to produce EOS images, we cannot go
                      ahead with the scan if you are pregnant or unsure of pregnancy status. Please return to
                      us for the scan once you are certain of not being pregnant.
                    </p>
                  </div>
                </div>
              </article>

              {/* Acute Injury */}
              <article className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-4">
                  <div className="shrink-0">
                    <FaUserInjured className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900">Acute Injury</h3>
                    <p className="mt-3 text-slate-700 leading-relaxed">
                      We can only scan you using the self-referral pathway if your injury/pain is less
                      than three months old. According to current medical practice, injury is considered
                      acute (new) if it is less than three months old.
                    </p>
                    <p className="mt-3 text-slate-700 leading-relaxed">
                      As EOS Imaging is more specific in uncovering root causes of <strong>chronic</strong> pain,
                      it wouldn’t be ethically correct to suggest EOS when another modality may better answer
                      the reason behind a very recent injury. Please revisit us if your pain becomes chronic.
                    </p>
                  </div>
                </div>
              </article>

              {/* Adult */}
              <article className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-4">
                  <div className="shrink-0">
                    <FaUser className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900">Adult</h3>
                    <p className="mt-3 text-slate-700 leading-relaxed">
                      Due to the nature of this scan, we are legally duty-bound to ensure that younger
                      patients fully understand the reasons for needing it. We therefore set an age
                      restriction for our self-referral pathway.
                    </p>
                    <p className="mt-3 text-slate-700 leading-relaxed">
                      You may still be eligible by being referred through one of our doctors. Please
                      contact us to find your local EOS scan referring doctor.
                    </p>
                  </div>
                </div>
              </article>

              {/* Height & Weight */}
              <article className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-4">
                  <div className="shrink-0">
                    <FaWeight className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900">Height &amp; Weight</h3>
                    <p className="mt-3 text-slate-700 leading-relaxed">
                      Our scanner has some limitations. If you’re taller than 190&nbsp;cm (6&nbsp;ft 3&nbsp;in)
                      and your weight is more than 300&nbsp;kg (47&nbsp;st), we can still perform the scan; however
                      3D reconstructions may not be included as the software will limit us. Your scan will still be
                      reported by a consultant Radiologist.
                    </p>
                  </div>
                </div>
              </article>

              {/* Red Flag Screening */}
              <article className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm lg:col-span-2">
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-4">
                  <div className="shrink-0">
                    <FaFlag className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900">Red Flag Screening</h3>
                    <p className="mt-3 text-slate-700 leading-relaxed">
                      If you answered “yes” to any red-flag questions, we can’t proceed with the scan under
                      the self-referral pathway. We must ensure you’re referred for the correct scan and that
                      another imaging modality isn’t more appropriate for your current condition.
                    </p>
                    <p className="mt-3 text-slate-700 leading-relaxed">
                      You may still be eligible by being referred by one of our doctors. Please contact us
                      to find your local EOS scan referring doctor.
                    </p>
                  </div>
                </div>
              </article>
            </div>

            {/* CTA (always this one) */}
            <div className="text-center mt-10">
              <CTAButton />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Eligibility;
