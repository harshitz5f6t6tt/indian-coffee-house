import { FadeIn } from "../animations/FadeIn";
import { BUSINESS_INFO } from "@/lib/constants";

export function SocialProofBar() {
  return (
    <section className="bg-[#C08A5B]/10 border-b border-[#C08A5B]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-20 overflow-hidden">
        <FadeIn 
          delay={0.2}
          className="flex flex-col md:flex-row items-center justify-between py-5 gap-4 md:gap-0"
        >
          <div className="flex items-center gap-3">
            <span className="text-[#C08A5B] text-xl">★</span>
            <span className="font-semibold text-[15px] text-[#1B120D]">
              {BUSINESS_INFO.googleRating} Google Rating
            </span>
          </div>
          
          <div className="hidden md:block w-[1px] h-4 bg-[#C08A5B]" />
          
          <div className="text-[14px] text-[#2D1B12]/80">
            {BUSINESS_INFO.yearsServing} Years Serving Unchahar
          </div>
          
          <div className="hidden md:block w-[1px] h-4 bg-[#C08A5B]" />
          
          <div className="text-[14px] text-[#2D1B12]/80">
            Loved by Families & Students
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
