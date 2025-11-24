import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <HeroSectionPages title="Privacy Policy" />

        {/* Content Section */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-12 space-y-12 text-slate-700">

            <p className="text-sm text-muted-foreground">Effective from: May 2025</p>
            <p><strong>CoreMed Solutions Ltd, trading as ScanAlign</strong><br />Registered under The Harley Street Hospital’s CQC Licence</p>

            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">1. Introduction</h2>
              <p>
                These terms apply from May 2025 and are provided by CoreMed Solutions Ltd,
                trading as ScanAlign, a service built to support your diagnostic journey with
                transparency and care.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">2. Scope of the Policy</h2>
              <p>
                This policy applies to all personal data we collect and process in connection with
                online consultations and bookings, in-person EOS scan appointments, telephone or
                email communications, and referrals from healthcare professionals. The data we
                handle may include your name, contact information, medical history, scan results,
                and any communications exchanged with us or your referrer.
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">3. Legal Compliance</h2>
              <p>
                We act as the data controller and comply fully with the UK General Data Protection
                Regulation (UK GDPR), the Data Protection Act 2018, the NHS Records Management Code
                of Practice (2021), and the Ionising Radiation (Medical Exposure) Regulations 2017
                (IR(ME)R). Our practices are also aligned with expectations set by the Care Quality
                Commission (CQC).
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">4. What Information We Collect</h2>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Identity and Contact Data:</strong> Full name, date of birth, postal address, telephone number, and email address.</li>
                <li><strong>Medical Data:</strong> Symptoms, past medical history, referral letters, clinical notes, and EOS scan images or results.</li>
                <li><strong>Administrative Data:</strong> Appointment records, consent forms, payment information, and correspondence history.</li>
                <li><strong>Technical Data:</strong> Anonymised website usage data gathered through cookies and analytics tools.</li>
              </ul>
              <p>
                We do not collect sensitive data unrelated to our service, such as sexual orientation,
                political opinions, or trade union membership.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">5. How We Collect Your Information</h2>
              <p>
                We gather your data in several ways. This includes information you provide directly,
                such as when you complete forms, speak with us on the phone, use our website, or attend
                an appointment. We also receive information from healthcare professionals who refer
                you to us. In addition, we collect data via secure and encrypted platforms used to
                manage bookings, imaging, and reporting.
              </p>
            </div>

            {/* Section 6 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">6. Why We Collect It</h2>
              <p>
                Your personal data is essential to delivering safe and accurate care. We collect it to
                assess and justify EOS imaging, perform diagnostic scans, deliver scan reports and
                medical summaries, coordinate appointments, communicate results, and meet our legal and
                clinical documentation requirements.
              </p>
            </div>

            {/* Section 7 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">7. Your Rights</h2>
              <p>Under the Data Protection Act 2018 and UK GDPR, you have the right to:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Request access to your personal data</li>
                <li>Ask for corrections to inaccurate or incomplete data</li>
                <li>Request deletion of your data where appropriate</li>
                <li>Object to or restrict the processing of your data</li>
                <li>Request a portable copy of your information</li>
                <li>Withdraw your consent at any time where consent is the basis of processing</li>
              </ul>
              <p>
                To exercise any of these rights, please contact us using the details provided in
                Section 15. We aim to respond to all legitimate requests within 30 days.
              </p>
            </div>

            {/* Section 8 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">8. Data Security</h2>
              <p>
                We take data security seriously. Your personal data is stored using encrypted digital
                systems and protected by secure servers. Access is limited to trained staff operating
                under strict role-based controls. Regular internal audits and reviews help us maintain
                the highest standards of information governance. In the unlikely event of a data breach,
                we will inform affected individuals and notify the Information Commissioner’s Office (ICO)
                in line with regulatory requirements.
              </p>
            </div>

            {/* Section 9 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">9. Sharing Your Information</h2>
              <p>
                We only share your data when necessary for your care or when required by law. This
                includes consultant radiologists interpreting your scans, referring clinicians or
                healthcare professionals involved in your care, and administrative staff responsible
                for bookings or coordination. Where necessary, we also disclose information to legal
                or regulatory authorities. We do not sell your data or share it for marketing purposes.
              </p>
            </div>

            {/* Section 10 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">10. Third-Party Services</h2>
              <p>
                We may use trusted third-party systems to support service delivery, such as secure
                image storage (PACS), online booking platforms, email systems, or payment processors.
                These providers are contractually bound to protect your data, are required to comply
                with UK data protection laws, and operate with encrypted access protocols.
              </p>
            </div>

            {/* Section 11 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">11. Data Retention</h2>
              <p>
                Your data is retained in line with NHS England’s Records Management Code of Practice
                (2021). EOS scan reports and associated medical records are stored for a minimum of
                eight years, or longer if clinically or legally necessary.
              </p>
            </div>

            {/* Section 12 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">12. Cookies and Website Analytics</h2>
              <h3 className="text-lg font-semibold text-[#219ABC]">What Are Cookies?</h3>
              <p>
                Cookies are small text files placed on your device that help websites function properly
                and enhance your user experience.
              </p>

              <h3 className="text-lg font-semibold text-[#219ABC]">Why We Use Them</h3>
              <p>
                We use cookies to enable core site functionality, understand how visitors interact with
                our site, improve overall performance, and personalise content.
              </p>

              <h3 className="text-lg font-semibold text-[#219ABC]">Types of Cookies</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>Essential Cookies: Required for basic site functions</li>
                <li>Third-Party Cookies: Used by trusted analytics tools like Google Analytics</li>
                <li>Functionality Cookies: Remember your preferences, such as location or language</li>
                <li>Performance Cookies: Help us track anonymous usage statistics</li>
              </ul>

              <h3 className="text-lg font-semibold text-[#219ABC]">Managing Your Preferences</h3>
              <p>
                You can manage or disable cookies through your browser settings. Please note that
                disabling some cookies may affect how parts of our website function. By continuing
                to use our site, you consent to our use of cookies.
              </p>
            </div>

            {/* Section 13 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">13. Your Responsibility</h2>
              <p>
                Please ensure the information you provide to us is accurate and up to date. Let us
                know if you do not wish your scan results to be shared with your referring clinician
                or GP.
              </p>
            </div>

            {/* Section 14 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">14. Updates to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Any changes will be published
                on this page with the revised date. Continued use of our services will indicate your
                acceptance of the updated terms.
              </p>
            </div>

            {/* Section 15 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#219ABC]">15. Contact Us</h2>
              <p>
                If you have any questions, wish to exercise your rights, or would like to lodge a
                complaint, please contact us:<br />
                <strong>Email:</strong> privacy@ScanAlign.co.uk
              </p>
              <p>
                If you are not satisfied with our response, you may contact the Information
                Commissioner’s Office (ICO): <a href="https://www.ico.org.uk" className="text-[#219ABC] underline">www.ico.org.uk</a>
              </p>
              <p>
                After using our services, you may receive an email or SMS inviting you to leave a
                review on Trustpilot. We do this to gather feedback, improve our services, and help
                future patients make informed decisions. These invitations are sent based on our
                legitimate interest in understanding patient experience. You are not obliged to
                leave a review, and you can unsubscribe from future requests at any time.
              </p>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
