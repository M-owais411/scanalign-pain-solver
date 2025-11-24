import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionPages from "@/components/HeroSectionPages";
import { Link } from "react-router-dom";

const Sitemap: React.FC = () => {
  const mainPages = [
    { title: "Home", path: "/" },
    { title: "About Us", path: "/about-us" },
    { title: "Eligibility", path: "/eligibility" },
    { title: "Patient Support", path: "/patient-support" },
    { title: "Register to Refer", path: "/register-to-refer" },
    { title: "FAQ", path: "/faq" },
    { title: "Booking", path: "/booking" },
  ];

  const specialtyPages = [
    { title: "Hip Replacement", path: "/hip-replacement" },
    { title: "Paediatrics", path: "/paediatrics" },
  ];

  const policyPages = [
    { title: "Privacy Policy", path: "/privacy-policy" },
    { title: "Terms of Use", path: "/terms-of-use" },
    { title: "Refund Policy", path: "/refund-policy" },
    { title: "Rescheduling Policy", path: "/rescheduling-policy" },
    { title: "Complaints Procedure", path: "/complaints-procedure" },
    { title: "Patients Rights", path: "/patients-right" },
    { title: "Patient Feedback", path: "/patient-feedback" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow">
        <HeroSectionPages title="Sitemap" />

        <section className="py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-12 space-y-12">
            
            {/* Main Pages */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Main Pages
              </h2>
              <ul className="grid md:grid-cols-2 gap-4">
                {mainPages.map((page) => (
                  <li key={page.path}>
                    <Link
                      to={page.path}
                      className="block p-4 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
                    >
                      <span className="text-lg font-medium text-foreground hover:text-primary">
                        {page.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specialty Pages */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Specialty Services
              </h2>
              <ul className="grid md:grid-cols-2 gap-4">
                {specialtyPages.map((page) => (
                  <li key={page.path}>
                    <Link
                      to={page.path}
                      className="block p-4 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
                    >
                      <span className="text-lg font-medium text-foreground hover:text-primary">
                        {page.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policy Pages */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Policies & Information
              </h2>
              <ul className="grid md:grid-cols-2 gap-4">
                {policyPages.map((page) => (
                  <li key={page.path}>
                    <Link
                      to={page.path}
                      className="block p-4 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
                    >
                      <span className="text-lg font-medium text-foreground hover:text-primary">
                        {page.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Sitemap;
