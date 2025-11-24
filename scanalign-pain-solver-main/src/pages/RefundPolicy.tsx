import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";

const RefundPolicy: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* HERO */}
        <HeroSectionPages
          title="Refund Policy"
        />

        {/* CONTENT */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-10 space-y-10">

            {/* Header block */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                <strong>CoreMed Solutions Ltd, trading as ScanAlign</strong>
              </p>
              <p className="text-sm text-muted-foreground">Effective from: May 2025</p>
            </div>

            {/* Purpose */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Purpose of This Policy</h2>
              <p className="text-slate-700 leading-relaxed">
                At ScanAlign, we’re not just here to process bookings – we aim to deliver peace of mind from
                start to finish. That means having a refund policy that reflects how we treat people: with
                honesty, empathy, and respect. We want every part of your journey, even the moments that don’t
                go to plan, to feel clear and fair.
              </p>
              <p className="text-slate-700 leading-relaxed">
                This policy outlines how refunds are handled, including scenarios involving cancellations,
                missed appointments, and finance agreements. It’s designed to ensure clarity, fairness, and
                confidence in the way we work.
              </p>
            </div>

            {/* Quick Summary */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900">Quick Summary</h3>
              <ul className="mt-4 space-y-2 list-disc pl-6 text-slate-700">
                <li><strong>Cancel more than 24 hours before:</strong> Full refund.</li>
                <li><strong>Cancel less than 24 hours before:</strong> £100 admin fee applies.</li>
                <li><strong>No-show:</strong> No refund, one free rebooking.</li>
                <li>
                  <strong>After scan/report issued:</strong> No refund unless there is a clinical or technical error.
                </li>
                <li><strong>Pay Monthly:</strong> See finance terms below.</li>
              </ul>
            </div>

            {/* Refunds for Cancellations */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Refunds for Cancellations</h2>
              <p className="text-slate-700 leading-relaxed">
                We understand that plans change. If you cancel more than 24 hours before your appointment,
                we’ll issue a full refund to your original payment method. If you used Pay It Monthly 0% finance,
                see the section below for how your agreement will be cancelled.
              </p>
              <p className="text-slate-700 leading-relaxed">
                If you cancel within 24 hours of your scan, we’ll still process your refund, deducting a
                <strong> £100 administrative fee</strong> to cover the clinical time already set aside. The
                remaining amount will be returned promptly. <em>Refund timing details are provided below.</em>
              </p>
            </div>

            {/* Missed Appointments */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Missed Appointments and No-Shows</h2>
              <p className="text-slate-700 leading-relaxed">
                If you miss your appointment without letting us know, we won’t be able to issue a refund.
                That said, we understand life happens. You’re welcome to <strong>rebook once at no additional charge</strong>.
                If you need to reschedule more than once, we’ll discuss the options with you fairly and openly.
              </p>
            </div>

            {/* After Scan */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">After Your Scan Has Taken Place</h2>
              <p className="text-slate-700 leading-relaxed">
                EOS scans involve clinical justification and radiation exposure, so once your scan is complete
                and your results have been delivered, refunds are generally not available <em>unless something has gone wrong</em>.
              </p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h4 className="font-semibold text-slate-900 mb-2">What “make it right” means</h4>
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  <li>
                    <strong>Technical failure or non-delivery:</strong> we will offer a priority <strong>re-scan at no cost</strong>. If a
                    diagnostic result still cannot be delivered, we will issue a <strong>full refund</strong>.
                  </li>
                  <li>
                    <strong>Clinical reporting error attributable to us:</strong> we will correct the report and, if appropriate,
                    offer a <strong>partial or full refund</strong> depending on impact, after clinical review.
                  </li>
                </ul>
              </div>
            </div>

            {/* Finance */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Refunds Through Pay It Monthly Finance</h2>
              <p className="text-slate-700 leading-relaxed">
                If you used Pay It Monthly 0% finance, here’s how refunds work:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li>
                  <strong>Cancel more than 24 hours before:</strong> your finance agreement is <strong>cancelled in full</strong>.
                </li>
                <li>
                  <strong>Cancel within 24 hours:</strong> we deduct the <strong>£100 admin fee</strong> and refund the remainder;
                  we notify Pay It Monthly so your agreement reflects this.
                </li>
                <li>
                  <strong>After your scan & results issued:</strong> the agreement normally remains active. If there’s a clinical
                  or technical error (see above), we’ll initiate the appropriate refund and instruct Pay It Monthly to adjust
                  the agreement accordingly.
                </li>
              </ul>
              <p className="text-slate-700">
                Finance-related cancellations must be initiated through the Pay It Monthly platform and confirmed by both parties.
                For full details, please see your <em>Pay It Monthly Terms &amp; Conditions</em>.
              </p>
            </div>

            {/* Timelines */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">When You’ll Receive Your Refund</h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li><strong>Card payments:</strong> typically <strong>3–5 working days</strong> to appear back in your account.</li>
                <li><strong>Bank transfers:</strong> please allow up to <strong>10 working days</strong>.</li>
                <li>
                  <strong>Pay It Monthly:</strong> processed according to their standard timeframes (typically
                  <strong> 3–10 working days</strong> after we action the request). We’ll confirm the expected window in your
                  refund email.
                </li>
              </ul>
              <p className="text-slate-700">
                You’ll receive an email from us as soon as your refund has been issued. If there’s any delay, we’ll update you
                straight away.
              </p>
            </div>

            {/* How to Request */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">How to Request a Refund</h2>
              <p className="text-slate-700">
                We’ve made it easy to request a refund. Email us at{" "}
                <a href="mailto:bookings@ScanAlign.co.uk" className="text-[#219ABC] underline">
                  bookings@ScanAlign.co.uk
                </a>{" "}
                with:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li>Your full name</li>
                <li>Appointment date</li>
                <li>How you paid (card / bank transfer / Pay It Monthly)</li>
                <li>A brief reason for cancellation</li>
              </ul>
              <p className="text-slate-700">
                You’re also welcome to call us on <a className="text-[#219ABC] underline" href="tel:02079350001">020 7935 0001</a>.
                We’ll always ask for an email confirmation to finalise the process.
              </p>
            </div>

            {/* Final Word */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">A Final Word</h2>
              <p className="text-slate-700 leading-relaxed">
                We know you don’t just book a scan — you trust us with something that matters. If you ever need to pause,
                cancel, or step away, we’ll handle that moment with the same care we bring to everything else we do.
              </p>
              <p className="text-slate-700 leading-relaxed">
                This policy is here to ensure fairness — not just because it protects everyone, but because it gives us the
                chance to show you what ScanAlign stands for: thoughtful, responsive, and human. If anything feels unclear or
                you want to talk it through, we’re here to help.
              </p>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default RefundPolicy;
