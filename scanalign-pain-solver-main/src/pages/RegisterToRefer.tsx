import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FaDownload } from 'react-icons/fa';
import Image from '@/assets/register.png'; // if you have a global image component
import HeroSectionPages from "@/components/HeroSectionPages";

import heroimg from '@/assets/hero.webp';

const WhyEOS = () => {
  const imgSrc = (img: any) => (typeof img === 'string' ? img : img?.src ?? '');

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* HERO */}
       <HeroSectionPages />  {/* no imports, no props */}
        {/* …rest of page… */}

        {/* Intro */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="grid md:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  Elevate Your Clinical Decisions with EOS Imaging
                </h2>
                <p className="text-slate-700">
                  ScanAlign’s EOS diagnostic imaging centre offers you a new level of diagnostic
                  confidence. With ultra-low dose, distortion-free, full-body scans performed in a
                  natural standing position, you get insight into posture, joint alignment, leg
                  length, pelvic tilt, sagittal balance, and more, all in one 15-second scan.
                </p>
              </div>

              <div>
                <img
                  src={Image}
                  alt="EOS Imaging"
                  className="w-full rounded-2xl shadow-lg object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bullets */}
        <section className="py-10 md:py-14 bg-slate-50">
          <div className="container mx-auto px-6 lg:px-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              How EOS Can Support Your Patient Care Decisions
            </h2>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li>Weight-bearing 2D/3D imaging: Full-body, functional imaging in standing posture</li>
                <li>Unstitched &amp; non-magnified views: Anatomically accurate without distortion</li>
                <li>Ultra-low radiation dose: Ideal for young patients and follow-up imaging</li>
              </ul>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li>Detailed sagittal and coronal alignment: Crucial for understanding back pain and imbalance</li>
                <li>Multiple joint views in one scan: Spine, pelvis, hips, knees, ankles assessed together</li>
                <li>Improved surgical planning: For orthopaedic, spinal, and sports injury cases</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Referral + HCP */}
<section className="py-10 md:py-14">
  <div className="container mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-8">
    {/* Referral Card with Button */}
    <article className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm flex flex-col">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
        How to register to start referring
      </h2>
      <p className="mt-4 text-slate-700">
        If you are GMC registered, you can simply download our Referral Form here and
        submit it to the email address stated on the form.
      </p>

      {/* Custom Download Button */}
      <div className="mt-6 text-center">
        <a
          href="/Referral-Form.pdf" // TODO: set to your real file
          download
          className="inline-flex items-center gap-2 bg-[#08A8B4] hover:bg-[#06909a] text-white font-semibold py-3 px-6 rounded-md shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 3a1 1 0 011 1v9.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L11 13.586V4a1 1 0 011-1z" />
            <path d="M5 20a1 1 0 011-1h12a1 1 0 110 2H6a1 1 0 01-1-1z" />
          </svg>
          <span>Download Referral Form</span>
        </a>
      </div>
    </article>

    {/* HCP Card */}
    <article className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
        Refer for EOS scans as a Healthcare Professional
      </h2>
      <div className="mt-4 space-y-4 text-slate-700">
        <p>
          If you don’t have GMC registration and are a HCP, you can simply register your
          interest and add your details in the contact section below.
        </p>
        <p>
          We offer face-to-face 2hr IRMER training to our HCPs for only £80, at our
          prestigious Pall Mall conference rooms, followed by refreshments.
        </p>
        <p>
          This training course will provide you with 5 years worth of IRMER certification.
        </p>
      </div>
    </article>
  </div>
</section>

      </main>

      <Footer />
    </div>
  );
};

export default WhyEOS;
