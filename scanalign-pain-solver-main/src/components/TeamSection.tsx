import { Card, CardContent } from "@/components/ui/card";
const teamMembers = [{
  name: "Dr. Nick Potter",
  title: "Consultant Osteopath",
  affiliation: "The Centre for Physical Medicine",
  image: "/lovable-uploads/2b4e853f-640b-4c46-8d54-1838fb39f5ab.png",
  quote: "EOS delivers ultra-low dose, standing whole-body imaging, helping osteopaths identify true skeletal misalignments and postural imbalances joint deformity and osteoarthritis, to guide more precise, personalised manual therapy and rehabilitation."
}, {
  name: "Mr. Mo Akmal",
  title: "Orthopaedic Consultant",
  affiliation: "The Harley Street Hospital",
  image: "/lovable-uploads/9c21b074-c029-4503-86e9-cd4e5e41e1b3.png",
  quote: "EOS allows me to see the whole body in perfect alignment – standing, weight-bearing, and all in one shot. It's changed the way I diagnose and plan surgery."
}, {
  name: "Dr. Simon Blease",
  title: "Consultant Radiologist",
  affiliation: "London Clinic",
  image: "/lovable-uploads/f9ba3007-25b9-4f42-b4e1-60be88a8eee9.png",
  quote: "EOS uniquely reveals skeletal causes of pain with unmatched clarity, providing whole-body weight-bearing scans at radiation doses clinically negligible, something MRI and CT simply can't achieve."
}, {
  name: "Sally Hews",
  title: "Orthotist",
  affiliation: "Braced for Scoliosis",
  image: "/lovable-uploads/sally-hews-new.png",
  quote: "EOS provides precise, low-radiation, whole-body alignment imaging, enabling early detection of scoliosis in children, facilitating tailored orthotic intervention and significantly reducing the likelihood of surgery."
}];
const TeamSection = () => {
  return <section className="mt-0 pt-8 bg-[#EFF2F5] relative overflow-hidden my-[50px]">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            EOS: The <span className="bg-gradient-primary bg-clip-text text-transparent">Gold Standard</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Trusted by <span className="font-bold text-foreground">1,000s of specialists worldwide</span> for both treatment planning and surgical precision
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => <Card key={index} className="group relative overflow-hidden bg-card border border-border/50 shadow-card backdrop-blur-sm hover:shadow-floating transition-all duration-500 animate-fade-in hover:-translate-y-3 hover:scale-105" style={{
          animationDelay: `${index * 100}ms`
        }}>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-lg"></div>
              
              {/* Profile image */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
                <img src={member.image} alt={`${member.name} - ${member.title} at ${member.affiliation}`} className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* Animated background circles */}
                <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute bottom-6 left-6 w-12 h-12 bg-white/5 rounded-full group-hover:scale-125 transition-transform duration-500"></div>
              </div>
              
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="font-semibold text-primary mb-1">{member.title}</p>
                  <p className="text-sm text-muted-foreground font-medium">{member.affiliation}</p>
                </div>
                
                <blockquote className="text-sm text-muted-foreground leading-relaxed italic border-l-2 border-primary/30 pl-3 group-hover:border-primary transition-colors duration-300">
                  "{member.quote}"
                </blockquote>
              </CardContent>

              {/* Subtle border glow */}
              <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/30 transition-colors duration-300 pointer-events-none"></div>
            </Card>)}
        </div>

        {/* Trust indicators */}
        <div className="mt-8 pb-8 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-card/60 backdrop-blur-sm border border-border/50 rounded-full px-6 py-3 shadow-card">
            <div className="flex items-center gap-1 ">
              {[...Array(5)].map((_, i) => <svg key={i} className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>)}
            </div>
            <span className="text-foreground  font-semibold">Trusted by Leading Medical Professionals</span>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10"></div>
    </section>;
};
export default TeamSection;