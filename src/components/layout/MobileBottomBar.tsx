import { BUSINESS_INFO } from "@/lib/constants";
import { Phone, MessageCircle } from "lucide-react";

export function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#1B120D] border-t border-[#C08A5B]/20 z-40 flex">
      <a 
        href={BUSINESS_INFO.phoneLink}
        className="flex-1 flex items-center justify-center gap-2 text-[#F5E6D3] font-medium active:bg-white/5"
      >
        <Phone size={18} className="text-[#C08A5B]" />
        Call Now
      </a>
      <div className="w-[1px] bg-[#C08A5B]/20 h-full" />
      <a 
        href={BUSINESS_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 text-[#25D366] font-medium active:bg-[#25D366]/10"
      >
        <MessageCircle size={18} />
        WhatsApp
      </a>
    </div>
  );
}
