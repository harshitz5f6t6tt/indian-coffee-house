"use client";

import { useRef } from "react";
import { BUSINESS_INFO } from "@/lib/constants";
import { Button } from "../ui/Button";
import { FadeIn } from "../animations/FadeIn";

export function FinalCtaBanner() {
  const ref = useRef(null);

  return (
    <section ref={ref} className="relative py-32 md:py-48 overflow-hidden flex items-center justify-center text-center">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0" 
        style={{ backgroundImage: "url('/designarena_image_dqizeufh.jpg')" }}
      />
      {/* Subtle Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0" />

      <div className="relative z-10 max-w-[800px] mx-auto px-6">
        <FadeIn>
          <h2 className="font-serif text-[46px] md:text-[64px] leading-[1.1] text-[#F5E6D3] mb-10 tracking-tight">
            We are Waiting.
          </h2>
        </FadeIn>
        
        <FadeIn delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            href={BUSINESS_INFO.phoneLink} 
            size="lg" 
            className="w-full sm:w-auto bg-[#1B120D] text-[#F5E6D3] hover:bg-[#2D1B12] shadow-xl"
          >
            Call Us Now
          </Button>
          <Button 
            href={BUSINESS_INFO.mapUrl} 
            variant="ghost" 
            size="lg" 
            className="w-full sm:w-auto border-[#F5E6D3]/30 text-[#F5E6D3] hover:bg-[#F5E6D3]/10 hover:border-[#F5E6D3]/50 hover:shadow-none"
          >
            Get Directions
          </Button>
        </FadeIn>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#F5E6D3]/10" />
    </section>
  );
}
