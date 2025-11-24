import { useState } from "react";
import { Menu, X, Video } from "lucide-react";
import harleyStreetLogo from "@/assets/hsh.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-2 left-2 right-2 md:top-4 md:left-4 md:right-4 bg-background/95 backdrop-blur-sm border border-border rounded-xl md:rounded-2xl z-50 shadow-lg">
        <div className="container mx-auto px-3 md:px-6">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logos */}
            <div className="flex items-center gap-4">
              <a
                href="/"
                aria-label="Go to ScanAlign homepage"
                className="w-24 md:w-28 flex justify-center"
              >
                <img
                  src="/lovable-uploads/ScanAlign.png"
                  alt="ScanAlign Logo"
                  width="112"
                  height="31"
                  className="w-full h-auto object-contain img-optimized"
                  loading="eager"
                />
              </a>

              <div className="w-px h-6 bg-border" />

              <div className="w-32 md:w-32 flex justify-center">
                <img
                  src={harleyStreetLogo}
                  alt="Harley Street Hospital Logo"
                  width="112"
                  height="31"
                  className="w-full h-auto object-contain img-optimized"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <a href="/#how-it-works" className="text-sm xl:text-base text-muted-foreground hover:text-primary transition-colors">
                How It Works
              </a>
              <a href="/#reviews" className="text-sm xl:text-base text-muted-foreground hover:text-primary transition-colors">
                Reviews
              </a>
              <a href="/#pricing" className="text-sm xl:text-base text-muted-foreground hover:text-primary transition-colors">
                Pricing
              </a>
              <a href="/#faqs" className="text-sm xl:text-base text-muted-foreground hover:text-primary transition-colors">
                FAQs
              </a>
            </nav>

            {/* CTA */}
            <div className="hidden sm:flex relative z-10">
              <a
                href="https://app.iclosed.io/e/ScanAlign/scanalign1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 bg-accent hover:bg-accent/90 text-white font-semibold py-2 sm:py-2.5 px-3 sm:px-4 rounded-md shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.01] w-full sm:w-auto justify-center"
              >
                <span className="inline-flex items-center justify-center rounded-lg bg-white/20 p-1 sm:p-1.5">
                  <Video className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                </span>
                <span className="text-xs sm:text-sm">Free Video Consultation</span>
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-sm">
          <div className="pt-20 pb-6 px-4">
            <nav className="space-y-4">
              {[
                { href: "/#how-it-works", label: "How It Works" },
                { href: "/#reviews", label: "Reviews" },
                { href: "/#pricing", label: "Pricing" },
                { href: "/#faqs", label: "FAQs" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-3 px-4 text-lg text-foreground hover:text-primary hover:bg-muted rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}

              <div className="flex">
                <a
                  href="https://app.iclosed.io/e/ScanAlign/scanalign1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-20 inline-flex items-center gap-2 sm:gap-3 bg-accent hover:bg-accent/90 text-white font-semibold py-3 sm:py-4 px-4 sm:px-6 rounded-md shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] w-full sm:w-auto justify-center"
                >
                  <span className="inline-flex items-center justify-center rounded-lg bg-white/20 p-1.5 sm:p-2">
                    <Video className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </span>
                  <span className="text-sm sm:text-base">Free Video Consultation</span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
