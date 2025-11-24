import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";

const TermsOfUse: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <HeroSectionPages title="Terms & Conditions" />

        {/* Content */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-12 space-y-12 text-slate-700">

            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#219ABC]">
                1. Introduction & Purpose
              </h2>
              <p>
                These terms apply from May 2025 and are provided by CoreMed Solutions Ltd,
                trading as ScanAlign, a service built to support your diagnostic journey
                with transparency and care.
              </p>

              <h3 className="text-xl font-semibold text-[#219ABC]">Why These Terms Matter</h3>
              <p>
                We believe clarity builds trust. This page sets out what you can expect
                from us and what we ask in return when you use our diagnostic scan service.
                By booking with us or using our website, you’re agreeing to these terms.
              </p>

              <h3 className="text-xl font-semibold text-[#219ABC]">Who We Are</h3>
              <p>
                ScanAlign is a private diagnostic imaging service based in London, operating
                under The Harley Street Hospital’s Care Quality Commission (CQC) registration.
                We specialise in ultra-low-dose, weight-bearing EOS scans to help uncover
                posture-related pain, chronic issues, or injury risk factors. All scans are
                delivered under IR(ME)R 2017-compliant protocols, with reports reviewed by
                a registered clinical practitioner or consultant radiologist.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#219ABC]">
                2. What You’re Getting
              </h2>
              <p>
                Your scan fee covers the complete ScanAlign service, which includes:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>A pre-scan video consultation (free of charge)...</li>
                <li>
                  For paediatric patients, a further consultation shall be conducted with a
                  ScanAlign Doctor via our partners from GP Online, operating under their
                  own CQC licence.
                </li>
                <li>
                  Justification and referral by an IR(ME)R-trained radiographer (or GP Online
                  for paediatric cases).
                </li>
                <li>EOS scan performed in a standing, weight-bearing position.</li>
                <li>Four EOS skeletal alignment assessments. For children, three assessments are provided only.</li>
                <li>Consultant radiologist report.</li>
                <li>A post-scan GP video consultation to explain your findings.</li>
                <li>Digital summary delivered to the patient following the video consultation with the ScanAlign Doctor.</li>
                <li>
                  Follow-up support 4–6 weeks after the scan to understand your referral
                  journey and see how else we might assist. (free of charge for the betterment of our service)
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#219ABC]">
                3. Who Can Be Scanned & How We Proceed
              </h2>

              <h3 className="text-xl font-semibold text-[#219ABC]">Eligibility & Referrals</h3>
              <p>
                You must be 18 or older, or accompanied by a parent or guardian if under 18.
                Scans are only conducted once clinically justified. For adults, referrals
                are processed by our radiographer on the day of your scan. For paediatric
                patients, the referral is made by a registered doctor from GP Online, our
                partner provider, who operates under their own independent CQC licence using
                the completed patient screening.
              </p>

              <h3 className="text-xl font-semibold text-[#219ABC]">Consent & Referral</h3>
              <p>
                Prior to your appointment, you will be asked to complete a Patient Safety
                Questionnaire which includes clinical screening and consent confirmation.
                This consent may be documented in writing or verbally in some cases. No scan
                will ever be performed without your informed and voluntary agreement, and we
                are committed to explaining all aspects of the scan so you feel supported and
                comfortable throughout.
              </p>

              <h3 className="text-xl font-semibold text-[#219ABC]">Patient Information & Identification</h3>
              <p>
                To ensure your scan is safe and clinically appropriate, we may ask for at
                least three identifiers such as your name, date of birth, and address. You
                may also be asked to share any relevant health history or prior imaging. If
                you are a female aged 12 to 55, we will ask about pregnancy status, including
                your last menstrual period, to ensure safe imaging practice. Please make sure
                all information provided is accurate and up to date.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#219ABC]">
                4. How to Book and Pay
              </h2>
              <p>
                You can book online, by phone, or in person. Your appointment is only
                confirmed once payment is received or a finance plan is approved. If your
                finance application is unsuccessful, your appointment will not be confirmed
                until full payment is made by card or bank transfer. We accept card, bank
                transfer, or 0% finance via our regulated partner, AyanPay.
              </p>
              <p>
                Your agreement with us starts when your booking is confirmed and payment is
                received, or when your finance agreement is activated and confirmed by the
                provider.
              </p>
              <p>
                We may decline a referral or booking if it poses a risk to safety, clinical
                appropriateness, or regulatory standards. If so, we’ll explain clearly and
                respectfully.
              </p>
              <p>
                We strive to keep our service details and pricing accurate and up to date,
                so you always know exactly what to expect. If there’s an error, we’ll let
                you know and give you the option to proceed or cancel. Promotional offers
                may be changed or withdrawn at any time.
              </p>
              <p>
                If you need to reschedule, please give at least 24 hours’ notice to avoid a
                £100 fee. Appointments changed within less than 24 hours may not be
                reallocated. If you arrive late, we will do our best to accommodate you, but
                we may need to reschedule depending on clinic availability.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#219ABC]">
                5. What Happens After the Scan
              </h2>
              <h3 className="text-xl font-semibold text-[#219ABC]">Patient Responsibilities</h3>
              <p>
                We ask that you partner with us by sharing accurate and complete information
                throughout the process. This includes attending appointments on time,
                safeguarding your personal belongings, informing us of any health changes
                that could affect your eligibility, and ensuring that your booking details
                are accurate. If we identify misleading or incomplete information, we may
                cancel or postpone your appointment to protect your safety and the integrity
                of our service. You are also responsible for acting on any onward referrals
                made by our partner GP service, as we are not responsible for managing
                third-party medical care after your consultation.
              </p>

              <h3 className="text-xl font-semibold text-[#219ABC]">Limitations of Liability</h3>
              <p>
                While we strive to provide clear, high-quality imaging and support, ScanAlign
                is not responsible for decisions made by external clinicians. We believe in
                collaborative care, and while we may refer you to trusted healthcare
                providers, the advice and treatment decisions they make remain outside of our
                control. We are not liable for harm, delay, or misinterpretation resulting
                from any third-party healthcare provider, whether referred by us or not.
                Additionally, we do not accept responsibility for any indirect losses or
                third-party site content. Compensation for property damage or loss is
                limited to direct, proven costs.
              </p>
            </div>

            {/* Section 6 */}
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#219ABC]">
                6. Legal & Website Use
              </h2>
              <h3 className="text-xl font-semibold text-[#219ABC]">Data & Privacy</h3>
              <p>
                We’re fully compliant with the UK GDPR and the Data Protection Act 2018. We
                only collect what’s needed to deliver your scan and never share your data
                without consent unless legally required. By using our services, you
                explicitly consent to your report and scan images being shared with GP
                Online (our partner provider), as well as any GP, specialist, or clinician
                you nominate. By providing your contact details, you consent to being
                contacted by ScanAlign via phone, email, or SMS for appointment-related
                communications and essential service updates. We may update our Privacy
                Policy from time to time. You are encouraged to review it periodically for
                any changes.
              </p>

              <h3 className="text-xl font-semibold text-[#219ABC]">Website Terms & Disclaimer</h3>
              <p>
                All images, text, and branding are the property of ScanAlign. If you wish to
                reuse any of our content or media, contact us first. Website use confirms
                acceptance of these terms. Information provided on the site is for general
                awareness only and does not constitute medical advice.
              </p>
            </div>

            {/* Section 7 */}
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#219ABC]">
                7. Ongoing Support
              </h2>
              <h3 className="text-xl font-semibold text-[#219ABC]">Feedback & Service Improvement</h3>
              <p>
                We value feedback as a vital part of improving our service. Whether it’s a
                compliment, suggestion, or constructive comment, your thoughts matter to us.
              </p>

              <h3 className="text-xl font-semibold text-[#219ABC]">Raising Concerns or Making a Complaint</h3>
              <p>
                If you’re dissatisfied with any aspect of your experience, we’re here to
                listen and address your concerns. Our complaints process is fair,
                confidential, and designed to resolve issues quickly and respectfully. For
                full transparency on how we manage your information and finances, you can
                always refer to our Privacy Policy or Finance Compliance Notice.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfUse;
