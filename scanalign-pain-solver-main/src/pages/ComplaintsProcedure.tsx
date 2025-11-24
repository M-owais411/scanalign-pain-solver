import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";

const ComplaintsProcedure: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <HeroSectionPages
          title="Complaints Procedure"
        />

        {/* Content */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-10 space-y-10">

            {/* Intro */}
            <div className="space-y-4">
              <p className="text-slate-700 leading-relaxed">
                At ScanAlign, we believe that true care extends beyond the scan. If
                something hasn’t gone as expected, we don’t just want to hear about it,
                we need to. Every complaint is a valuable opportunity to understand
                your experience, restore your trust, and improve the service we offer
                to every patient who walks through our doors.
              </p>
            </div>

            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">1. Our Commitment to You</h2>
              <p className="text-slate-700 leading-relaxed">
                We are committed to listening to your concerns with empathy and openness.
                We aim to resolve issues fairly and promptly, and we use your feedback
                to drive real improvements across our service. Most importantly, we
                guarantee that raising a concern will never affect the care you receive.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">2. Who Can Raise a Concern</h2>
              <p className="text-slate-700 leading-relaxed">
                Complaints are welcome from any patient who has used our services. We
                also accept complaints from carers, family members, or advocates acting
                on a patient’s behalf, provided appropriate consent is given.
              </p>
              <p className="text-slate-700 leading-relaxed">
                To help us investigate effectively, we ask that complaints be made within{" "}
                <strong>12 months</strong> of the issue occurring or coming to your attention.
                Where there are exceptional reasons for a delay, we will still consider your concern.
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">3. How to Raise a Complaint</h2>
              <p className="text-slate-700 leading-relaxed">
                You can submit a complaint in writing, over the phone, or in person.
                Please include your full name and contact information, the date of your
                appointment or interaction, a clear explanation of what happened, and
                what you feel would be a fair outcome.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2">
                <p><strong>Email:</strong>{" "}
                  <a href="mailto:complaints@ScanAlign.co.uk" className="text-[#219ABC] underline">
                    complaints@ScanAlign.co.uk
                  </a>
                </p>
                <p><strong>Phone:</strong>{" "}
                  <a href="tel:02079350001" className="text-[#219ABC] underline">
                    020 7935 0001
                  </a>
                </p>
                <p><strong>Address:</strong> 19 Harley Street, London, W1G 9QJ</p>
              </div>
              <p className="text-slate-700 leading-relaxed">
                We can also provide this procedure in large print or alternative formats.
                If you require an interpreter or communication support, please let us know
                and we’ll adapt our approach to meet your needs.
              </p>
            </div>

            {/* Section 4 - Steps */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">4. What Happens Next – Step by Step</h2>
              <ol className="list-decimal pl-6 space-y-2 text-slate-700">
                <li><strong>Acknowledgement:</strong> We’ll confirm receipt of your complaint within two working days.</li>
                <li><strong>Investigation:</strong> A senior team member or our registered complaints lead will carry out a fair and thorough review.</li>
                <li><strong>Outcome:</strong> We aim to respond within 10 working days. If we need longer, we’ll keep you updated.</li>
                <li><strong>Resolution:</strong> You’ll receive a written response explaining our findings and any actions taken.</li>
              </ol>
              <p className="text-slate-700 leading-relaxed">
                If we haven’t resolved your complaint within 28 days, or if you’re unhappy
                with our final response, you may choose to escalate the matter.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">5. What We Do with Your Complaint</h2>
              <p className="text-slate-700 leading-relaxed">
                We believe every complaint is a chance to improve. Your concerns are not
                only reviewed to resolve the issue, they are also analysed to help us
                identify patterns and prevent future problems. If something can be
                corrected, retrained, or redesigned, we make it happen.
              </p>
            </div>

            {/* Section 6 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">6. Possible Outcomes</h2>
              <p className="text-slate-700 leading-relaxed">
                Depending on the nature of the issue, outcomes may include:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li>An apology and explanation</li>
                <li>A follow-up appointment or correction of service</li>
                <li>A policy or process review</li>
                <li>Staff training to avoid recurrence</li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                Your complaint will be taken seriously and addressed by people with the
                authority to make meaningful change.
              </p>
            </div>

            {/* Section 7 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">7. If You're Still Unhappy</h2>
              <p className="text-slate-700 leading-relaxed">
                If you feel your complaint was not handled fairly or remains unresolved,
                you can escalate your concern to the Care Quality Commission (CQC):
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-1">
                <p><strong>Website:</strong>{" "}
                  <a href="https://www.cqc.org.uk" className="text-[#219ABC] underline">www.cqc.org.uk</a>
                </p>
                <p><strong>Phone:</strong> 03000 616161</p>
                <p><strong>Address:</strong> CQC National Customer Service Centre, Citygate, Gallowgate, Newcastle upon Tyne, NE1 4PA</p>
              </div>
            </div>

            {/* Section 8 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">8. Independent Support</h2>
              <p className="text-slate-700 leading-relaxed">
                If you need help making a complaint, confidential and independent advice
                is available:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li>POhWER – 0300 456 2370 | <a href="https://www.pohwer.net" className="text-[#219ABC] underline">www.pohwer.net</a></li>
                <li>VoiceAbility – 0300 303 1660 | <a href="https://www.voiceability.org" className="text-[#219ABC] underline">www.voiceability.org</a></li>
                <li>NHS Advocacy Services – available via your local council</li>
              </ul>
            </div>

            {/* Section 9 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">9. Final Word</h2>
              <p className="text-slate-700 leading-relaxed">
                Raising a complaint isn’t just your right, it’s a valuable contribution
                to improving our care. We are here to listen, to learn, and to make things
                right. If we didn’t meet your expectations, we want the opportunity to earn
                your trust again.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Your experience matters and your voice helps shape how we serve every
                patient after you.
              </p>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ComplaintsProcedure;
