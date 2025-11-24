import { Separator } from "@/components/ui/separator";
import {
  Instagram,
  Facebook,
  Youtube,
  Mail,
  Globe,
  Phone,
  MapPin,
  Clock,
  Shield,
  Award,
  Heart,
  Stethoscope,
  Calendar,
  Linkedin,
} from "lucide-react";
import { SiTiktok, SiThreads, SiPinterest } from "react-icons/si";
import harleyStreetLogo from "@/assets/hsw.png";
import Scanalignwhite from "@/assets/scanalign-white.png";

const socials = [
  { icon: Instagram, label: "Instagram", color: "hover:bg-pink-500", link: "https://www.instagram.com/ScanAlign/" },
  { icon: SiTiktok, label: "TikTok", color: "hover:bg-black", link: "https://www.tiktok.com/@ScanAlign" },
  { icon: Facebook, label: "Facebook", color: "hover:bg-blue-600", link: "https://www.facebook.com/ScanAlign" },
  { icon: Youtube, label: "YouTube", color: "hover:bg-red-600", link: "https://www.youtube.com/@ScanAlign" },
  { icon: Linkedin, label: "LinkedIn", color: "hover:bg-blue-700", link: "https://www.linkedin.com/company/scanalign/" },
  { icon: SiThreads, label: "Threads", color: "hover:bg-purple-600", link: "https://www.threads.net/@ScanAlign" },
  { icon: SiPinterest, label: "Pinterest", color: "hover:bg-red-500", link: "https://www.pinterest.com/ScanAlign/" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-secondary via-secondary/95 to-secondary/90 text-secondary-foreground overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/5"></div>
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10"></div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2 space-y-6 animate-fade-in">
              {/* Partnership Logos */}
              <div className="group flex items-center gap-6">
                <img
                  src={Scanalignwhite}
                  alt="ScanAlign Logo"
                  className="h-8 w-auto transition-all duration-300 group-hover:scale-105 filter drop-shadow-lg"
                />
                <div className="w-px h-6 bg-border"></div>
                <img
                  src={harleyStreetLogo}
                  alt="Harley Street Hospital Logo"
                  className="h-8 w-auto transition-all duration-300 group-hover:scale-105 filter drop-shadow-lg"
                />
              </div>

              {/* Partnership Badge */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105 max-w-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/20 rounded-full">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-bold text-sm">Trusted Partnership</h4>
                </div>
                <p className="text-xs text-white">
                  In partnership with The Harley Street Hospital - bringing world-class medical expertise to advanced
                  imaging technology.
                </p>
              </div>

              <p className="text-secondary-foreground/90 leading-relaxed max-w-lg font-medium">
                Revolutionising musculoskeletal imaging with advanced EOS 3D technology. Comprehensive analysis with
                ultra-low radiation exposure.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105 group">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-white" />
                    <h4 className="font-bold text-sm">CQC Licensed</h4>
                  </div>
                  <p className="text-xs text-white">Harley Street Hospital</p>
                </div>

                <div className="bg-gradient-to-br from-accent/10 to-primary/10 p-4 rounded-xl border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:scale-105 group">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-white" />
                    <h4 className="font-bold text-sm">Award Winning</h4>
                  </div>
                  <p className="text-xs text-white">Nobel Prize technology</p>
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="space-y-3">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <Heart className="w-4 h-4 text-white" />
                  Connect With Us
                </h4>
                <div className="flex gap-3 flex-wrap">
                  {socials.map((social, index) => {
                    const Icon = social.icon as any;
                    return (
                      <a
                        key={index}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-2.5 bg-secondary-foreground/10 rounded-lg ${social.color} hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1 group relative overflow-hidden`}
                        aria-label={social.label}
                        title={social.label}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
                        <Icon className="w-5 h-5 relative z-10" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-4 animate-fade-in" style={{ animationDelay: "200ms" }}>
              <h4 className="font-bold text-white flex items-center gap-2">
                {/* <Stethoscope className="w-4 h-4 text-white" /> */}
                Navigation
              </h4>

              <ul className="space-y-2">
                {[
                  { name: "About Us", href: "/about-us" },
                  { name: "Eligibility", href: "/eligibility" },
                  { name: "Paediatrics", href: "/paediatrics" },
                  { name: "Register to Refer", href: "/register-to-refer" },
                  { name: "FAQs", href: "/faqs" },
                  { name: "Patient Support", href: "/patient-support" },
                  { name: "Patient Feedback", href: "/patient-feedback" },
                  { name: "Patients Right", href: "/patients-right" },
                ].map((link, index) => (
                  <li key={index} className="group">
                    <a
                      href={link.href}
                      className="block p-2 rounded-lg hover:bg-primary/10 transition-all duration-300 hover:translate-x-1"
                    >
                      <div className="text-sm font-medium text-secondary-foreground group-hover:text-primary transition-colors">
                        {link.name}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 animate-fade-in" style={{ animationDelay: "400ms" }}>
              <h4 className="font-bold text-white flex items-center gap-2">
                {/* <Phone className="w-4 h-4 text-white" /> */}
                Get In Touch
              </h4>

              <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-4 rounded-xl border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg group">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white" />
                    <div>
  <a
    href="https://www.google.com/maps/place/ScanAlign/@51.5174421,-0.1465176,846m/data=!3m2!1e3!4b1!4m6!3m5!1s0x48761b1542bb8d93:0xd5e9539dcd93cd3!8m2!3d51.5174421!4d-0.1465176!16s%2Fg%2F11yd0kqkxm"
    target="_blank"
    rel="noopener noreferrer"
    className="text-sm font-medium text-white hover:underline"
  >
    19 Harley St, London W1G 9QJ
  </a>
</div>

                  </div>

                  {/* ✅ Phone placed ABOVE email */}
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-white" />
                    <div>
                      <a
                        href="tel:+442079350001"
                        className="text-sm font-medium text-white hover:underline"
                      >
                        020 7935 0001
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-white" />
                    <div>
                      <a
                        href="mailto:contact@scanalign.co.uk"
                        className="text-sm font-medium text-white hover:underline"
                      >
                        contact@scanalign.co.uk
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-white" />
                    <div>
                      <p className="text-sm font-medium">Mon-Fri: 9am - 6pm</p>
                    </div>
                  </div>
                </div>
              </div>

              <a href="https://app.iclosed.io/e/ScanAlign/scanalign1" target="_blank" rel="noopener noreferrer">
                <div className="bg-gradient-primary p-4 rounded-xl text-white hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)] transition-all duration-300 hover:scale-105 group cursor-pointer mt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5" />
                    <h5 className="font-bold">Book Consultation</h5>
                  </div>
                  <p className="text-white/90 text-sm">Free video consultation available</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-secondary-foreground/10 bg-secondary/50 backdrop-blur-sm">
          <div className="container mx-auto px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
              {/* Copyright and Developer Info */}
              <div className="text-center lg:text-left space-y-2">
                <p className="text-secondary-foreground/90 font-medium text-sm">
                  &copy; {year} ScanAlign. All rights reserved.
                </p>
                <p className="text-xs text-secondary-foreground/70 flex items-center justify-center lg:justify-start gap-1">
                  Developed with <Heart className="w-3 h-3 text-accent" fill="currentColor" stroke="currentColor" /> by
                  <span className="font-semibold text-white hover:text-accent transition-colors cursor-pointer">Webspires</span>
                </p>
              </div>

              {/* Policy Links */}
              <div className="flex flex-wrap justify-center lg:justify-end gap-x-6 gap-y-2 text-sm">
                {[
                  { name: "Terms of Use", href: "/terms-of-use" },
                  { name: "Privacy Policy", href: "/privacy-policy" },
                  { name: "Refund Policy", href: "/refund-policy" },
                  { name: "Rescheduling Policy", href: "/rescheduling-policy" },
                  { name: "Complaints Procedure", href: "/complaints-procedure" },
                ].map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="text-secondary-foreground/80 hover:text-primary transition-all duration-300 relative group whitespace-nowrap"
                  >
                    <span className="relative z-10">{link.name}</span>
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
