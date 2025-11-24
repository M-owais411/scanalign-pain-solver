import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";
// replace the broken import with these:
import { HiOutlineVideoCamera } from 'react-icons/hi'; // Video icon (Heroicons)
import { MdOutlineMedicalServices } from 'react-icons/md'; // Doctor/medical icon



const PatientSupport: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <HeroSectionPages title="Patient Support" />

        {/* Steps Section */}
<section className="py-16 bg-gradient-to-b from-white to-slate-50">
  <div className="container mx-auto px-6 lg:px-12">
    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-12 text-center">
      Your Journey so far
    </h2>

    <div className="grid md:grid-cols-3 gap-10">
      {/* Step 1 */}
      <div className="relative bg-white rounded-2xl shadow-lg p-8 border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-all">
        <div className="absolute -top-5 left-5 bg-[#219ABC] text-white w-12 h-12 flex items-center justify-center rounded-full font-bold text-lg shadow-md">
          01
        </div>
        <div className="text-center mt-6">
          <div className="text-5xl mb-4">💻</div>
          <h3 className="text-xl font-semibold text-[#219ABC] mb-2">
            Free video consultation
          </h3>
          <p className="text-slate-600">
            Free video consultation with an EOS Specialist to assess symptoms and history.
          </p>
        </div>
      </div>

      {/* Step 2 */}
      <div className="relative bg-white rounded-2xl shadow-lg p-8 border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-all">
        <div className="absolute -top-5 left-5 bg-[#219ABC] text-white w-12 h-12 flex items-center justify-center rounded-full font-bold text-lg shadow-md">
          02
        </div>
        <div className="text-center mt-6">
          <div className="text-5xl mb-4">🩻</div>
          <h3 className="text-xl font-semibold text-[#219ABC] mb-2">
            The scan day
          </h3>
          <p className="text-slate-600">
            Visit ScanAlign at Harley Street for your EOS 3D full body scan.
          </p>
        </div>
      </div>

      {/* Step 3 */}
      <div className="relative bg-white rounded-2xl shadow-lg p-8 border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-all">
        <div className="absolute -top-5 left-5 bg-[#219ABC] text-white w-12 h-12 flex items-center justify-center rounded-full font-bold text-lg shadow-md">
          03
        </div>
        <div className="text-center mt-6">
          <div className="text-5xl mb-4">👨‍⚕️</div>
          <h3 className="text-xl font-semibold text-[#219ABC] mb-2">
            Doctor video consultation
          </h3>
          <p className="text-slate-600">
            Post-scan video consultation with a doctor to explain results and referral.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

        {/* Support Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                Continual Support Throughout Your Lifetime
              </h2>
              <p className="text-slate-700 leading-relaxed">
                At ScanAlign, we don’t just scan and send you on your way. We built
                this service around one idea:{" "}
                <em>
                  what would we want if it were us or someone we loved going through this?
                </em>{" "}
                That mindset is baked into every part of what we do. We go further,
                and support you for longer because we know a scan is only the
                beginning, not the end. This isn’t a tick-box service. It’s a
                patient-first mission to help you finally get clarity, confidence,
                and a clear direction forward.
              </p>
            </div>
            <div>
              <img
                src="/src/assets/support1.jpg"
                alt="Patient support consultation"
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </section>

        {/* Progress Section */}
        <section className="py-16">
          <div className="container mx-auto px-6 lg:px-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Monitoring your progress
            </h2>
            <p className="text-slate-700 leading-relaxed">
              From your very first video consultation to the moment you receive your
              report, we’ll be walking this journey with you. That includes helping
              you prepare for your GP or consultant appointment, answering your
              questions once you’ve had time to digest your results, and even
              checking in with you a few months later to see where you’re at. Because
              real care doesn’t stop when the report lands in your inbox — it
              continues until you feel seen, heard, and supported.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PatientSupport;
