import mriScannerIllustration from '@/assets/mri-scanner-optimized.webp';
import eosScannerIllustration from '@/assets/eos-scanner-optimized.webp';

const LyingDownVsStandingSection = () => {
  return (
    <section className="pt-4 pb-8 lg:pt-4 lg:pb-8 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 my-[2px]">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-10 lg:mb-12 animate-fade-in">
          <div className="inline-block bg-card/60 backdrop-blur-sm border-destructive/20 rounded-3xl px-4 md:px-6 py-3 md:py-4 mb-4 md:mb-6">
            <h2 className="text-3xl text-[#000000] md:text-5xl lg:text-5xl font-bold leading-snug">
              Why <span className="text-red-600">Lying Down Scans</span> Miss the Real Issue
            </h2>
          </div>
        </div>

        {/* Main Comparison */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-14 items-start">
            
            {/* Lying Down Side */}
            <div className="group animate-fade-in">
              <div className="bg-card/80 backdrop-blur-sm border-2 border-destructive/20 rounded-2xl p-6 md:p-8 shadow-card hover:shadow-xl transition-all duration-500 hover:border-destructive/40 transform hover:-translate-y-2">
                <div className="text-center mb-6">
                  <h3 className="md:text-2xl font-bold text-destructive text-2xl">Lying down</h3>
                  <p className="text-base font-semibold mt-1 text-destructive">Muscles are relaxed</p>
                  <p className="font-light mt-2 text-black italic">Hiding the cause</p>
                </div>

                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <img src={mriScannerIllustration} alt="MRI/CT Scanner" className="w-36 md:w-44 lg:w-48 h-auto object-contain group-hover:scale-110 transition-transform duration-500 img-optimized" width="192" height="192" loading="lazy" />
                    <div className="absolute inset-0 bg-destructive/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                  </div>
                </div>

                <p className="text-center text-base md:text-lg text-muted-foreground leading-relaxed">
                  <span className="text-destructive font-bold">Common scans</span> like X-ray, MRI or CT are done{' '}
                  <span className="font-bold text-destructive">lying down</span>, without engaging the muscles in order to reveal true <br />alignment.
                </p>
              </div>
            </div>

            {/* Standing Side */}
            <div className="group animate-fade-in">
              <div className="bg-card/80 backdrop-blur-sm border-2 border-primary/20 rounded-2xl p-6 md:p-8 shadow-card hover:shadow-xl transition-all duration-500 hover:border-primary/40 transform hover:-translate-y-2">
                <div className="text-center mb-6">
                  <h3 style={{ color: "#08A8B4" }} className="md:text-2xl font-bold text-2xl">Standing</h3>
                  <p className="text-base font-semibold mt-1" style={{ color: "#08A8B4" }}>Muscles are engaged</p>
                  <p className="font-light mt-2 text-black italic">Revealing the cause</p>
                </div>

                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <img src={eosScannerIllustration} alt="EOS Scanner" className="w-36 md:w-44 lg:w-48 h-auto object-contain group-hover:scale-110 transition-transform duration-500 img-optimized" width="192" height="192" loading="lazy" />
                    <div className="absolute inset-0 bg-primary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                  </div>
                </div>

                <p className="text-center text-base md:text-lg text-muted-foreground leading-relaxed">
                  An <span className="text-primary font-bold">EOS standing full-body scan</span> shows posture with{' '}
                  <span className="font-bold text-primary">muscles engaged</span>, revealing true weight-bearing alignment.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-destructive/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      </div>
    </section>
  );
};

export default LyingDownVsStandingSection;
