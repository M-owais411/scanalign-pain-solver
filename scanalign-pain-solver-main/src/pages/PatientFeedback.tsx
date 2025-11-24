import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";

const PatientFeedback: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <HeroSectionPages title="Patient Feedback" />

        {/* Content */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-12 space-y-12 text-slate-700">
            
            {/* Intro */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                At ScanAlign, we don’t just want satisfied patients, we aim to create delighted ones.
              </h2>
              <p>
                Our mission is to deliver a service that’s not only clinically accurate, but emotionally 
                reassuring, remarkably efficient, and truly memorable. Your feedback plays a central role in that mission.
              </p>
            </div>

            {/* Why Feedback Matters */}
            <div>
              <h3 className="text-xl font-semibold text-[#219ABC] mb-3">Why Your Feedback Matters</h3>
              <p>
                Every patient we serve helps shape the future of ScanAlign. When you share what worked, 
                what stood out, or how you felt, you help us reinforce what’s going well and fine-tune the smaller 
                details that make a big difference.
              </p>
              <p className="mt-3">
                We don’t wait for problems to arise. We use praise, observations, and thoughtful suggestions to 
                continuously refine how we welcome, scan, support, and guide every person through their journey.
              </p>
            </div>

            {/* Tell Us */}
            <div>
              <h3 className="text-xl font-semibold text-[#219ABC] mb-3">Tell Us What Made a Difference</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>What surprised you, in a good way?</li>
                <li>Was there a moment where you felt especially reassured?</li>
                <li>Is there anything you’d recommend we always keep doing?</li>
              </ul>
              <p className="mt-3">
                Whether it’s a single moment or just a sense that you were in good hands — we’d love to hear it.
              </p>
            </div>

            {/* What Happens */}
            <div>
              <h3 className="text-xl font-semibold text-[#219ABC] mb-3">What Happens with Your Feedback</h3>
              <p>
                Every message is reviewed by our leadership team and, with your permission, shared to highlight 
                what’s working and inspire consistency across the service.
              </p>
              <p className="mt-3 font-medium">In the past year, your feedback has helped us:</p>
              <ul className="list-disc list-inside space-y-2 mt-2">
                <li>Redesign our appointment welcome flow</li>
                <li>Improve how we communicate report timelines</li>
                <li>Add a “what to expect” email ahead of scan day</li>
              </ul>
              <p className="mt-3">
                Your experience directly shapes how we improve care for every patient after you.
              </p>
            </div>

            {/* Co-create */}
            <div>
              <h3 className="text-xl font-semibold text-[#219ABC] mb-3">Become Part of the Experience</h3>
              <p>
                When you give us feedback, you’re not just commenting, you’re co-creating. Some of the touches that 
                patients love most today came directly from suggestions just like yours.
              </p>
              <p className="mt-3">
                If you’d like to leave a testimonial, share your story, or contribute anonymously to our patient 
                insight reviews — let us know. We welcome it.
              </p>
            </div>

            {/* Thank You */}
            <div>
              <h3 className="text-xl font-semibold text-[#219ABC] mb-3">Thank You</h3>
              <p>
                Thank you for choosing ScanAlign. We know you have options, and we’re grateful you trusted us.
              </p>
              <p className="mt-3">
                If we made your experience smoother, clearer, or more empowering let us know, so we can offer the same 
                and better to every patient after you.
              </p>
              <p className="mt-3">
                Every kind word, fresh perspective, or honest suggestion helps us grow.
              </p>
              <p className="mt-4 font-medium">
                We’d love to hear yours:{" "}
                <a href="mailto:feedback@ScanAlign.co.uk" className="text-[#219ABC] underline">
                  feedback@ScanAlign.co.uk
                </a>{" "}
                or speak with one of our team at the end of your appointment.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PatientFeedback;
