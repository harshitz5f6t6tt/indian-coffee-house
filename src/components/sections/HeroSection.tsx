import { BUSINESS_INFO } from "@/lib/constants";
import { Button } from "../ui/Button";
import { GoogleReviewsBadge } from "../ui/GoogleReviewsBadge";
import { FadeIn } from "../animations/FadeIn";

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center pt-20 overflow-hidden bg-[#1B120D]">
      {/* Background Image with Ken Burns effect */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-ken-burns opacity-60 md:opacity-100"
          style={{ backgroundImage: "url('/images/hero/hero-bg.webp')" }}
        />
        {/* Advanced 3-stop gradient for better text legibility on dark side */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B120D] via-[#1B120D]/80 to-transparent" />
        <div className="absolute inset-0 bg-black/20" />
        {/* Grain texture */}
        <div className="absolute inset-0 bg-grain pointer-events-none" />
      </div>

      <div className="max-w-[1200px] w-full mx-auto px-6 md:px-10 lg:px-20 relative z-10">
        <div className="max-w-[600px] flex flex-col items-start">
          
          <FadeIn delay={0.2} className="flex items-center gap-4 mb-6">
            <span className="w-[2px] h-[60px] bg-[#C08A5B] block transform origin-top animate-draw-line" />
            <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#F5E6D3]/80">
              — Since 1985 · Unchahar, U.P. —
            </span>
          </FadeIn>

          <h1 className="font-serif text-[58px] md:text-[72px] leading-[1.05] tracking-[-0.02em] text-[#F5E6D3] mb-6">
            <FadeIn delay={0.5} as="span" className="block">Unchahar&rsquo;s Most</FadeIn>
            <FadeIn delay={0.62} as="span" className="block text-[#C08A5B] italic pr-4">Beloved Coffee&nbsp;House.</FadeIn>
          </h1>

          <FadeIn delay={0.85}>
            <p className="text-[16px] md:text-[18px] text-[#F5E6D3]/70 leading-[1.7] mb-10 max-w-[480px]">
              Serving legendary cold coffee, paper-thin dosas, and fresh memories for over {BUSINESS_INFO.yearsServing} years.
            </p>
          </FadeIn>

          <FadeIn delay={1.0} className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto">
            <Button href="#menu" size="lg" className="w-full sm:w-auto">
              View Menu
            </Button>
            <Button href={BUSINESS_INFO.mapUrl} variant="ghost" size="lg" className="w-full sm:w-auto">
              Get Directions
            </Button>
          </FadeIn>

          <FadeIn delay={1.3}>
            <GoogleReviewsBadge />
          </FadeIn>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-50 hidden md:flex">
        <span className="text-[10px] uppercase tracking-widest text-[#F5E6D3]">Scroll</span>
        <div className="w-[1px] h-12 bg-[#F5E6D3]/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-[#C08A5B] animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
