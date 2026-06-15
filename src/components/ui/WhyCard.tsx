import { WhyCardData } from "@/data/whyCards";

export function WhyCard({ card }: { card: WhyCardData }) {
  return (
    <div className="group relative bg-[#2D1B12] rounded-xl p-8 overflow-hidden transition-all duration-300 hover:bg-[#322016] hover:scale-[1.01] hover:shadow-2xl hover:shadow-black/20">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-0 bg-[#C08A5B] transition-all duration-300 ease-out group-hover:h-full group-hover:top-0 group-hover:translate-y-0" />
      
      <div className="absolute -right-2 top-4 font-serif italic text-[80px] leading-none text-[#F5E6D3] opacity-5 select-none transition-transform duration-500 group-hover:scale-110 group-hover:-translate-x-2">
        {card.number}
      </div>

      <div className="relative z-10">
        <h3 className="font-serif text-[24px] text-[#F5E6D3] mb-3">
          {card.title}
        </h3>
        <p className="text-[15px] text-[#F5E6D3]/60 leading-relaxed max-w-[90%]">
          {card.description}
        </p>
      </div>
    </div>
  );
}
