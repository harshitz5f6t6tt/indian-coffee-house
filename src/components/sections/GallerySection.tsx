"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { galleryData } from "@/data/gallery";
import { SectionHeading } from "../ui/SectionHeading";
import { StaggerChildren } from "../animations/StaggerChildren";
import { SlideIn } from "../animations/SlideIn";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  
  const nextImage = useCallback((e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev !== null && prev < galleryData.length - 1 ? prev + 1 : 0));
  }, []);
  
  const prevImage = useCallback((e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : galleryData.length - 1));
  }, []);

  const handleGalleryKeyDown = useCallback((index: number, e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(index);
    }
  }, [openLightbox]);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-[#1B120D] relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-20">
        <SectionHeading
          label="Gallery"
          heading="Life at the House."
          theme="dark"
          className="mb-16 md:mb-24"
        />

        <StaggerChildren
          staggerDelay={0.05}
          className="grid grid-cols-2 md:grid-cols-4 gap-[2px] md:gap-4 auto-rows-[150px] md:auto-rows-[250px]"
        >
          {galleryData.map((item, index) => (
            <SlideIn
              key={item.id}
              direction="up"
              distance={20}
              stagger
              className={cn(
                "relative group overflow-hidden cursor-pointer rounded-sm md:rounded-xl",
                item.isLarge ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
              )}
            >
              <div
                role="button"
                tabIndex={0}
                aria-label={`View ${item.alt} — ${item.caption}`}
                onClick={() => openLightbox(index)}
                onKeyDown={(e) => handleGalleryKeyDown(index, e)}
                className="absolute inset-0"
              >
                {item.src.includes('gallery-') ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#2D1B12] to-[#1B120D] text-center p-4 border border-white/5 overflow-hidden">
                    {/* Subtle animated shimmer background */}
                    <div className="absolute inset-0 img-skeleton opacity-10" />
                    <div className="relative z-10 flex flex-col items-center">
                      <span className="text-[#C08A5B] text-xl mb-1 filter drop-shadow-[0_2px_6px_rgba(192,138,91,0.25)] animate-pulse">📷</span>
                      <span className="text-[9px] font-sans text-white/30 tracking-[0.2em] uppercase font-semibold mb-0.5">
                        ICH Gallery
                      </span>
                      <span className="font-serif italic text-xs text-[#C08A5B]">
                        Coming Soon
                      </span>
                    </div>
                  </div>
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-all duration-[800ms] ease-out group-hover:scale-105 group-hover:brightness-110 group-hover:saturate-110"
                    sizes={item.isLarge ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                  />
                )}
                
                {/* Caption pill reveal on hover */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hidden md:block">
                  <div className="bg-[#1B120D]/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-[13px] text-white truncate shadow-lg">
                    {item.caption}
                  </div>
                </div>
              </div>
            </SlideIn>
          ))}
        </StaggerChildren>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-[#1B120D]/95 backdrop-blur-xl flex items-center justify-center animate-in fade-in duration-300"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image: ${galleryData[lightboxIndex].alt}`}
        >
          <button 
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X size={32} strokeWidth={1} />
          </button>
          
          <button 
            className="absolute left-6 text-white/50 hover:text-white transition-colors z-10 p-4"
            onClick={prevImage}
            aria-label="Previous image"
          >
            <ChevronLeft size={48} strokeWidth={1} />
          </button>
          
          <div className="relative w-full max-w-[90vw] h-[80vh] flex items-center justify-center" onClick={e => e.stopPropagation()}>
            {galleryData[lightboxIndex].src.includes('gallery-') ? (
              <div className="relative flex flex-col items-center justify-center bg-gradient-to-br from-[#2D1B12] to-[#1B120D] text-center p-8 overflow-hidden rounded-2xl max-w-[450px] w-[90%] h-[280px] border border-white/10 shadow-2xl">
                <div className="absolute inset-0 img-skeleton opacity-10" />
                <span className="text-[#C08A5B] text-4xl mb-4 animate-pulse">📷</span>
                <h3 className="font-serif text-2xl text-white mb-2">Captured Moments</h3>
                <p className="text-[14px] text-white/60 max-w-[320px] leading-relaxed font-sans">
                  We are capturing our beautiful daily cafe scenes. This photo will be published shortly!
                </p>
              </div>
            ) : (
              <Image
                src={galleryData[lightboxIndex].src}
                alt={galleryData[lightboxIndex].alt}
                fill
                className="object-contain animate-in zoom-in-95 duration-400 ease-out"
              />
            )}
            <div className="absolute bottom-0 left-0 right-0 text-center pb-4 text-white/80 font-serif text-lg">
              {galleryData[lightboxIndex].caption}
            </div>
          </div>
          
          <button 
            className="absolute right-6 text-white/50 hover:text-white transition-colors z-10 p-4"
            onClick={nextImage}
            aria-label="Next image"
          >
            <ChevronRight size={48} strokeWidth={1} />
          </button>
        </div>
      )}
    </section>
  );
}
