import { ReviewData } from "@/data/reviews";
import { Star } from "lucide-react";

export function ReviewCard({ review }: { review: ReviewData }) {
  return (
    <div className="relative bg-white rounded-xl p-8 border border-black/5 flex flex-col h-full min-h-[280px] transition-all duration-300 hover:shadow-xl hover:shadow-black/5 hover:scale-[1.01]">
      <div className="absolute -top-4 -left-2 font-serif text-[120px] text-[#1B120D] opacity-[0.03] leading-none select-none pointer-events-none">
        &ldquo;
      </div>
      
      <div className="relative z-10 flex-1">
        <div className="flex gap-1 mb-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star 
              key={i} 
              size={16} 
              className={i < review.rating ? "fill-[#C08A5B] text-[#C08A5B]" : "fill-gray-200 text-gray-200"} 
            />
          ))}
        </div>
        
        <p className="text-[17px] text-[#1B120D] leading-relaxed mb-8 flex-1">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="relative z-10 mt-auto pt-6 border-t border-black/5">
        <h4 className="font-serif font-semibold text-[#1B120D] text-lg">
          {review.reviewerName}
        </h4>
        <p className="text-[13px] text-[#2D1B12]/60 mt-1">
          {review.context}
        </p>
      </div>
    </div>
  );
}
