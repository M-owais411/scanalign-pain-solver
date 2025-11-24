import Header from '@/components/Header';
import Footer from '@/components/Footer';
import heroimg from '@/assets/hero.webp';
import aboutimg from '@/assets/about-page.webp';
import HeroSectionPages from "@/components/HeroSectionPages";
const AboutUs = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <Header />

      {/* Main content */}
      <main className="flex-grow">
         {/* HERO */}
       <HeroSectionPages />  {/* no imports, no props */}
        {/* …rest of page… */}


        {/* About Us Section */}
<section className="py-16 container mx-auto px-6 lg:px-12">
  <div className="grid lg:grid-cols-2 gap-12 items-center">
    
    {/* LEFT: Content */}
    <div>
      
      
      <p className="text-lg text-muted-foreground leading-relaxed mb-2">
        At <span className="font-semibold text-foreground">ScanAlign</span>, we help patients get clear answers 
        about their spine, posture, and joints.
      </p>

      <p className="text-lg text-muted-foreground leading-relaxed mb-2">
        We are the UK’s only private provider of 
        <span className="font-semibold"> full-body, weight-bearing EOS scans</span>. 
        This advanced imaging captures your entire skeleton in just 15 seconds 
        with ultra-low radiation. It shows the whole picture in a way traditional 
        X-ray, CT, or MRI cannot.
      </p>

      <p className="text-lg text-muted-foreground leading-relaxed mb-2">
        Many people come to us after years of tests and no real solution. 
        We uncover issues such as pelvic tilt, leg length discrepancy, gait imbalance, 
        and sagittal alignment problems, helping you and your clinician 
        make the right decisions.
      </p>

      <p className="text-lg text-muted-foreground leading-relaxed mb-2">
        Based in London’s Harley Street, we work with leading surgeons, sports 
        medicine specialists, and physiotherapists to give you accurate answers 
        and a clear way forward.
      </p>

      <p className="text-lg text-muted-foreground leading-relaxed">
        We are not a hospital. There are no long waiting lists or unnecessary steps, 
        only a focused, specialist service built on precision, transparency, 
        and patient trust.
      </p>
    </div>

    {/* RIGHT: Image */}
    <div className="flex justify-center">
      <img 
        src={aboutimg}
        alt="About ScanAlign" 
        className="rounded-xl shadow-lg w-full max-w-md lg:max-w-full"
      />
    </div>
  </div>
</section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AboutUs;
