import { cn } from "@/lib/utils";
import { BUSINESS_INFO } from "@/lib/constants";
import { Star } from "lucide-react";

export function GoogleReviewsBadge({ className }: { className?: string }) {
  return (
    <a
      href={BUSINESS_INFO.reviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 transition-all duration-300 hover:bg-white/20 hover:border-white/40",
        className
      )}
    >
      <div className="flex -space-x-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={14}
            className={i === 5 ? "fill-white/30 text-white/30" : "fill-[#C08A5B] text-[#C08A5B]"}
          />
        ))}
      </div>
      <span className="text-[13px] font-medium text-white">
        <strong className="text-[#C08A5B]">{BUSINESS_INFO.googleRating}</strong> on Google
      </span>
    </a>
  );
}
