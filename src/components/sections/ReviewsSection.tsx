import { SectionHeading } from "../ui/SectionHeading";
import { ReviewCard } from "../ui/ReviewCard";
import { Carousel } from "../ui/Carousel";
import { reviewsData } from "@/data/reviews";
import { FadeIn } from "../animations/FadeIn";
import { BUSINESS_INFO } from "@/lib/constants";
import { Star } from "lucide-react";
import { Button } from "../ui/Button";

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-[#F8F4EE] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-20">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-12">
          
          {/* Rating Summary */}
          <FadeIn className="lg:w-1/3 flex flex-col justify-center">
            <SectionHeading
              label="Reviews"
              heading="What Unchahar Says."
              align="left"
              className="mb-8"
            />
            
            <div className="flex items-center gap-6 mb-6">
              <span className="font-serif text-[80px] leading-none text-[#1B120D] tracking-tight">
                {BUSINESS_INFO.googleRating}
              </span>
              <div className="flex flex-col gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star 
                      key={i} 
                      size={24} 
                      className={i === 5 ? "fill-gray-200 text-gray-200" : "fill-[#C08A5B] text-[#C08A5B]"} 
                    />
                  ))}
                </div>
                <span className="text-[15px] font-medium text-[#2D1B12]/70">
                  Based on Google Reviews
                </span>
              </div>
            </div>

            <Button href={BUSINESS_INFO.reviewsUrl} variant="secondary" className="w-fit">
              Read All Reviews
            </Button>
          </FadeIn>

          {/* Carousel */}
          <FadeIn delay={0.2} className="lg:w-2/3 w-full">
            <Carousel>
              {reviewsData.map((review) => (
                <div key={review.id} className="min-w-[300px] md:min-w-[400px] snap-center">
                  <ReviewCard review={review} />
                </div>
              ))}
            </Carousel>
          </FadeIn>
          
        </div>

      </div>
    </section>
  );
}
