const bullets = [
  "Hip replacement planning may miss subtle pelvic tilt; an EOS Scan adds whole-body alignment data to guide implant choice.",
  "Hip replacement outcomes could be affected by leg length difference; an EOS Scan helps quantify discrepancy for correction.",
  "Hip replacement pain may continue if spinal balance is overlooked; an EOS Scan shows spine–pelvis–hip links for targeted care.",
  "Hip replacement revision risk might rise without joint chain context; an EOS Scan provides the wider view to reduce surprises.",
];

const HipFold2WhyEOS = () => {
  return (
    <section
      id="hip-why-eos"
      className="relative bg-muted py-24 sm:py-28 lg:py-12"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT — TEXT CONTENT */}
          <div className="max-w-2xl">
            {/* Small text */}
            <p className="text-accent font-semibold text-sm sm:text-base uppercase tracking-wide">
             Whole-body alignment data that may inform safer, more predictable hip replacement decisions.
            </p>

            {/* Big title */}
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-slate-900">
              
              Why an EOS Scan could change everything
            </h2>

            {/* Bullet points */}
            <ul className="mt-8 space-y-4 text-base sm:text-lg text-slate-700">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-accent"></span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT — IMAGE */}
          <div className="relative">
            <img
              src="/lovable-uploads/hip.jpeg"
              alt="Pre-operative planning view showing pelvic tilt and limb length targets"
              className="w-full max-w-md mx-auto rounded-2xl shadow-xl object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HipFold2WhyEOS;
