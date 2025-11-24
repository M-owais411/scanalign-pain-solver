import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";

const ReschedulingPolicy: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* HERO */}
        <HeroSectionPages
          title="Rescheduling Policy"
        />

        {/* CONTENT */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-10 space-y-10">

            {/* Intro */}
            <div className="space-y-4">
              <p className="text-slate-700 leading-relaxed">
                We get it. Life happens. Whether you’ve got a last-minute conflict,
                a travel hiccup, or simply need more time, we’re here to make
                rescheduling simple, respectful, and fair to everyone involved.
              </p>
              <p className="text-slate-700 leading-relaxed">
                This page explains how to change your appointment, what kind of notice
                we need, and how we handle exceptional cases. Our aim is to be flexible
                while protecting clinical time and ensuring other patients aren’t kept waiting.
              </p>
            </div>

            {/* How to Reschedule */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">How to Reschedule</h2>
              <p className="text-slate-700">
                To request a new scan time, just contact our friendly booking team:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li>
                  <a href="mailto:bookings@ScanAlign.co.uk" className="text-[#219ABC] underline">
                    bookings@ScanAlign.co.uk
                  </a>
                </li>
                <li>
                  <a href="tel:02079350001" className="text-[#219ABC] underline">
                    020 7935 0001
                  </a>
                </li>
              </ul>
              <p className="text-slate-700">
                Please include your name, your original appointment date and time, and a
                few alternative dates that work for you. We’ll do our best to accommodate you
                quickly and smoothly.
              </p>
            </div>

            {/* Timing & Fees */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Timing and Fees</h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li>
                  <strong>More than 24 hours in advance:</strong> We’ll reschedule your appointment at no charge.
                </li>
                <li>
                  <strong>Less than 24 hours:</strong> A £100 rescheduling fee may apply, as your slot was
                  held specifically for you and is difficult to reallocate at short notice.
                </li>
              </ul>
            </div>

            {/* Missed Appointments */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Missed Appointments</h2>
              <p className="text-slate-700 leading-relaxed">
                If you miss your scan without letting us know, it’s considered a missed appointment.
                Unfortunately, no refund can be issued in this case.
              </p>
              <p className="text-slate-700 leading-relaxed">
                That said, we believe in second chances. We’ll offer you <strong>one complimentary rebooking</strong>.
                If a second appointment is missed, we may ask for upfront payment before confirming any future bookings.
              </p>
            </div>

            {/* PayItMonthly Finance */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">If You Used Pay It Monthly Finance</h2>
              <p className="text-slate-700">
                If your scan was booked through a Pay It Monthly 0% finance plan:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li><strong>More than 24 hours in advance:</strong> no impact on your agreement.</li>
                <li>
                  <strong>Within 24 hours:</strong> the £100 rescheduling fee may be added to your finance balance.
                </li>
              </ul>
              <p className="text-slate-700">
                For the full picture, please refer to your{" "}
                <em>Pay It Monthly Terms &amp; Conditions</em>.
              </p>
            </div>

            {/* Life Happens */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-3">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Life Happens – Talk to Us</h2>
              <p className="text-slate-700 leading-relaxed">
                We understand emergencies. If you’re rescheduling due to a medical issue,
                bereavement, or unexpected travel disruption, let us know. If you can provide
                supporting evidence, we’ll do everything we can to waive the fee. We approach
                each case with empathy and discretion.
              </p>
            </div>

            {/* Confirmation */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Final Step: Confirmation</h2>
              <p className="text-slate-700 leading-relaxed">
                Once your new scan time is confirmed, we’ll send you a follow-up email. If you don’t
                receive it within 24 hours, please give us a call so we can make sure everything’s set.
              </p>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ReschedulingPolicy;
