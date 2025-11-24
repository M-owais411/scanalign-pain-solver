import nobelPrizeBanner from "@/assets/Nobel-prize-new.png";

const NobelPrizeBannerSection = () => {
  return (
    <section
      className="py-section-sm mt-8 mb-10 bg-[#fef9e7]"
      aria-label="Nobel Prize Banner"
    >
      <div className="container w-full px-0">
        <div className="animate-fade-in">
          {/* Keep aspect ratio to prevent CLS */}
          <div
            className="
              mx-auto 
              rounded-none sm:rounded-lg 
              shadow-subtle 
              w-full 
              overflow-hidden 
              md:max-w-2xl 
              lg:max-w-5xl
            "
            style={{ aspectRatio: "1248 / 254" }}
          >
            <img
              src={nobelPrizeBanner}
              alt="The Nobel Prize Banner"
              className="
                w-full 
                h-full 
                object-contain sm:object-contain 
                bg-[#fef9e7] 
                img-optimized
              "
              width={1248}
              height={254}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NobelPrizeBannerSection;
