import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

const reviews = [
  {
    name: "Claire Salaman",
    rating: 5,
    quote: "So lucky to have access to this EOS machine!",
    review:
      "Fantastic service. Appointment booked same day and such helpful staff. Very lucky to have access to this EOS machine. Low dose radiation X-ray for children is the way forward.",
    condition: "EOS scan experience",
  },
  {
    name: "Fahim Chowdhury",
    rating: 5,
    quote: "Fantastic service, really friendly and professional.",
    review:
      "Came here for a full body scan to find out what was going on with my alignment and posture: Fantastic service from the team, really friendly and highly professional service. Scan itself was really quick, was in and out in no time.",
    condition: "Pediatric scan",
  },
  {
    name: "Debra Marland",
    rating: 5,
    quote: "Efficient, friendly staff and instant results.",
    review:
      "Very efficient, friendly staff. The EOS scanner is excellent for tracking scoliosis, as its low radiation allows for safer scanning. I get to see the results instantly, and so does the orthotist, allowing for immediate changes to bracing if required.",
    condition: "Diagnostic imaging",
  },
  {
    name: "John Wyles",
    rating: 5,
    quote: "Really insightful and super fast.",
    review:
      "Really insightful scan which was super fast and very informative. Time taken to explain EOS as a concept, and to briefly show and talk through my scan.",
    condition: "Back pain investigation",
  },
  {
    name: "Mai Youssef",
    rating: 5,
    quote: "An amazing experience with fantastic clarity.",
    review:
      "The EOS scan procedure was very easy, simple and quick. The clarity of images is amazing and gives a full overview of the entire spine from neck to lower back. The technician was very friendly and explaining things very clearly. The main advantage is that EOS emits less radiation than CT scanning yet gives more accurate results than X-rays. Overall an amazing experience.",
    condition: "Radiation safety advocate",
  },
  {
    name: "You'shay Asim",
    rating: 5,
    quote: "Very professional from door to scan. Thank you.",
    review:
      "Very professional. Did my EOS scan with these guys, professional service from Door to scan. Thank You. I have referred many friends and Patients to their services.",
    condition: "Ongoing monitoring",
  },
];

const ReviewsSection = () => {
  return (
    <section id="reviews" className="pt-4 pb-8 lg:pt-4 lg:pb-8 relative overflow-hidden scroll-mt-24 py-section bg-[#EFF2F5]">
      <div className="container mx-auto px-4 my-[20px]">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              <span className="text-[#000000]">Genuine Patients,</span>{" "}
              Genuine Reviews
            </span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-6 h-6 fill-yellow-400 text-yellow-400"
              />
            ))}
            <span className="text-lg font-semibold ml-2">
              5.0 Average Ratings
            </span>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real stories from real patients who found answers
          </p>
        </div>

        {/* Reviews Grid (Mobile: 4 reviews, Desktop: all reviews) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 4).map((review, index) => (
            <Card
              key={index}
              className="group hover:shadow-trust transition-all duration-300 animate-fade-in border-0 bg-card/80 backdrop-blur-sm h-full"
            >
              <CardContent className="p-6 flex flex-col h-full">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {review.name}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <div className="relative mb-4">
                  <Quote className="w-8 h-8 text-primary/20 absolute -top-2 -left-2" />
                  <p className="text-lg font-medium text-primary italic pl-6">
                    "{review.quote}"
                  </p>
                </div>

                {/* Review Text */}
                <div className="flex-1">
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {review.review}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Remaining Reviews: Hidden on Mobile, Visible on md+ */}
          <div className="hidden md:contents">
            {reviews.slice(4).map((review, index) => (
              <Card
                key={index + 4}
                className="group hover:shadow-trust transition-all duration-300 animate-fade-in border-0 bg-card/80 backdrop-blur-sm h-full"
              >
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {review.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="relative mb-4">
                    <Quote className="w-8 h-8 text-primary/20 absolute -top-2 -left-2" />
                    <p className="text-lg font-medium text-primary italic pl-6">
                      "{review.quote}"
                    </p>
                  </div>

                  <div className="flex-1">
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {review.review}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Trust indicators - now in one row on mobile */}
        <div className="mt-8 text-center animate-fade-in">
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border shadow-medical max-w-4xl mx-auto">
            {/* Flex on mobile, grid on md+ */}
            <div className="flex flex-row md:grid md:grid-cols-3 gap-8 items-center justify-center text-center">
              <div className="flex-1">
                <div className="text-xl font-bold text-primary mb-1">1000+</div>
                <div className="text-muted-foreground text-sm">Happy Patients</div>
              </div>
              <div className="flex-1">
                <div className="text-xl font-bold text-primary mb-1">5.0★</div>
                <div className="text-muted-foreground text-sm">Average Rating</div>
              </div>
              <div className="flex-1">
                <div className="text-xl font-bold text-primary mb-1">100%</div>
                <div className="text-muted-foreground text-sm">Would Recommend</div>
              </div>
            </div>
          </div>

          {/* Google Reviews Widget */}
          <GoogleReviewsWidget />
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
