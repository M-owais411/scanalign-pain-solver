const HipFold3Multimedia = () => {
  return (
    <section id="hip-f3-multimedia" className="relative bg-white py-24 sm:py-28 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* TEXT SECTION */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-accent font-semibold text-sm sm:text-base uppercase tracking-wide">
            Hip replacement explained with real alignment data
          </p>

          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-slate-900">
            Watch how whole-body images help plan and review <span className="text-[#2299BA]">hip replacement</span>.
          </h2>
        </div>

        {/* VIDEO WRAPPER */}
        <div className="mt-10 flex justify-center">
          <div className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-black/5">
            <iframe
              className="w-full h-full"
              src="https://player.vimeo.com/video/1127272566?h=18f6a1608a&autoplay=1"
              title="Hip replacement alignment walkthrough"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
              frameBorder="0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HipFold3Multimedia;
