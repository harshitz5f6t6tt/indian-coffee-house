import { BUSINESS_INFO } from "@/lib/constants";
import Link from "next/link";

const footerLinks = [
  { label: "Our Story", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
];

export function Footer() {
  return (
    <footer className="bg-[#1B120D] pt-16 pb-24 md:pb-8 border-t border-[#C08A5B]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          <div className="text-center md:text-left">
            <Link href="/" className="inline-flex items-center gap-2 mb-2">
              <span className="font-serif text-[28px] font-semibold text-[#F5E6D3]">
                {BUSINESS_INFO.name}
              </span>
              <span className="text-[#C08A5B] text-2xl">☕</span>
            </Link>
            <p className="font-serif text-[#C08A5B] italic text-[18px]">
              Established 1985
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 md:gap-8" aria-label="Footer navigation">
            {footerLinks.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className="text-[13px] font-medium tracking-wide uppercase text-[#F5E6D3]/70 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10 text-[13px] text-white/50">
          <p>&copy; 2026 {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Serving Unchahar since 1985.</p>
        </div>
      </div>
    </footer>
  );
}
