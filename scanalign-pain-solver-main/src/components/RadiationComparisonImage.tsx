const RadiationComparisonImage = () => {
  return (
    <section className="pt-12 pb-12 bg-[#EFF2F5]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">Radiation <span className="text-[#2299BA]"> Safety Comparison </span></h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            See the dramatic difference in radiation exposure between EOS and traditional scanning methods
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="max-w-5xl w-full">
            <img 
              src="/lovable-uploads/eos-radiation-comparison.png"
              alt="Radiation comparison chart showing EOS scans have 90% less radiation than traditional CT and X-ray scans, with specific mSv measurements for different scan types"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 max-w-2xl mx-auto">
            <p className="text-lg font-medium">
              <span className="text-primary font-bold">90% less radiation</span> means safer, 
              more frequent monitoring when needed - giving you complete peace of mind.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RadiationComparisonImage;