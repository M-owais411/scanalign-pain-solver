import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";

const PatientsRight: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* Hero (keeps the shared hero style) */}
        <HeroSectionPages title="Patients Rights" />

        {/* Content */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-12 space-y-12 text-slate-700">

            {/* Intro */}
            <div className="space-y-4">
              <p>
                At ScanAlign, our commitment goes beyond clinical accuracy, it extends to how you are treated, heard, and supported every step of the way. We believe that understanding your rights is key to making informed decisions about your health, and that true care is built on trust, transparency, and human connection.
              </p>
              <p>
                This page explains your core rights as a patient and outlines the support available to help you feel confident and cared for throughout your journey with us.
              </p>
            </div>

            {/* Right to Informed Consent */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Your Right to Informed Consent
              </h3>
              <p>
                You deserve to understand exactly why you’re having an EOS scan, including the benefits, the purpose, and any associated risks, before proceeding. You’ll never be scanned without your full and documented consent. If anything is unclear, you are always entitled to ask questions and receive clear, supportive answers. We want you to feel completely informed and confident before making any decision.
              </p>
            </div>

            {/* Dignity & Respect */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Your Right to Be Treated with Dignity and Respect
              </h3>
              <p>
                Everyone who comes through our doors is met with kindness, professionalism, and genuine care. We respect your
                privacy, culture, identity, and beliefs, and we ensure your personal preferences are considered as part of your care.
                You will always be treated as a person, not just a patient.
              </p>
            </div>

            {/* Privacy & Confidentiality */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Your Right to Privacy and Confidentiality
              </h3>
              <p>
                All personal and medical information you share with us is kept strictly confidential. We will only ever disclose your information with your consent, unless it’s required by law or essential to protect your safety. If you wish to view or amend your records, you can request access at any time. More details can be found in our Privacy Policy.
              </p>
            </div>

            {/* Access & Understand Results */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Your Right to Access and Understand Your Results
              </h3>
              <p>
                You have the right to receive your scan results in a timely, accessible format. Depending on your scan type, this may include a radiologist’s report and a personalised video explanation. You’re free to share your results with any healthcare professional of your choice.
              </p>
            </div>

            {/* Bring Someone */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Your Right to Bring Someone With You
              </h3>
              <p>
                Whether it’s for reassurance or emotional support, you are welcome to bring someone with you to your appointment.
                You can also request a chaperone if that helps you feel more at ease, just let us know ahead of time so we can arrange this for you.
              </p>
            </div>

            {/* Decline or Withdraw */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Your Right to Decline or Withdraw
              </h3>
              <p>
                At any point, even after booking, you have the right to change your mind. If you decide not to proceed, we’ll explain the implications honestly and clearly, but the final choice is always yours. Your autonomy is at the heart of everything we do.
              </p>
            </div>

            {/* Safe, Justified Imaging */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Your Right to Safe, Justified Imaging
              </h3>
              <p>
                We never perform scans unless they are clinically appropriate and safe. Every procedure is carried out under strict adherence to IR(ME)R 2017 and CQC guidelines. We follow the ALARA principle, ensuring radiation is kept as low as reasonably achievable without compromising diagnostic value.
              </p>
            </div>

            {/* Raise Concerns */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Your Right to Raise Concerns
              </h3>
              <p>
                If something hasn’t gone as expected, you have every right to speak up. We treat all concerns seriously and with discretion. Your future care will never be affected by your feedback, and we see every concern as an opportunity to do better.
              </p>
              <p>
                To raise a concern or make a complaint, you can contact us at{" "}
                <a href="mailto:complaints@ScanAlign.co.uk" className="text-[#219ABC] underline">
                  complaints@ScanAlign.co.uk
                </a>{" "}
                or call us on{" "}
                <a href="tel:02079350001" className="text-[#219ABC] underline">
                  020 7935 0001
                </a>
              </p>
              <p>
                You’re also free to approach the Care Quality Commission (CQC) or independent advocacy services if you prefer outside support.
              </p>
            </div>

            {/* Advocacy & Support */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Advocacy and Support Services
              </h3>
              <p>
                If you need help understanding your rights, making decisions, or raising concerns, independent organisations are here to support you. You can find NHS Advocacy Services online at www.nhs.uk advocacy. You can also contact POhWER by phone at 0300 456 2370 or visit www.pohwer.net. VoiceAbility can be reached on 0300 303 1660 or via www.voiceability.org
              </p>
            </div>

            {/* Equality */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Equality and Non Discrimination
              </h3>
              <p>
                We are committed to making our services equally accessible to all, regardless of age, gender, disability, ethnicity, religion, belief, sexual orientation, or social background. If there’s anything you need us to adapt to support your access or comfort, please tell us in advance, we’re here to help
              </p>
            </div>

            {/* Still Have Questions */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-semibold text-[#219ABC]">
                Still Have Questions?
              </h3>
              <p>
                If you’re unsure about any aspect of your rights or would simply like more guidance, our team is here to talk things through with you. Your wellbeing is our top priority, and we’ll always take the time to ensure you feel supported, informed, and respected.
              </p>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PatientsRight;
