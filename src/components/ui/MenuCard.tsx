"use client";

import { motion } from "framer-motion";
import { MenuItem } from "@/data/menu";
import { cn } from "@/lib/utils";
import { SPRING_STAGGER_CHILD, SPRING_HOVER } from "@/lib/animations";
import Image from "next/image";

const REAL_IMAGES = new Set([
  "/images/menu/dosa.webp",
  "/images/menu/cold-coffee.webp",
  "/images/menu/dahi-bada.webp",
  "/images/menu/pizza.webp",
]);

function hasRealImage(item: MenuItem) {
  return REAL_IMAGES.has(item.image);
}

function displayTag(item: MenuItem) {
  const tag = item.tags.find((t) => t !== "VEG");
  return tag || item.tags[0];
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRING_STAGGER_CHILD,
  },
};

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <motion.div
      layout
      variants={cardVariants}
      whileHover={{
        scale: 1.02,
        y: -6,
        transition: SPRING_HOVER,
      }}
      className={cn(
        "group relative flex flex-col bg-white/70 backdrop-blur-xl overflow-hidden rounded-2xl border border-white/20 shadow-xl shadow-black/5 transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/10 hover:border-white/40",
        item.isFeatured ? "md:col-span-2 md:flex-row" : "col-span-1"
      )}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl shadow-[0_0_30px_rgba(192,138,91,0.12)]" />

      <div className={cn(
        "relative overflow-hidden bg-[#F8F4EE]",
        item.isFeatured ? "w-full md:w-1/2 aspect-[4/3] md:aspect-auto" : "w-full aspect-[4/3]"
      )}>
        {!hasRealImage(item) ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1B120D] to-[#2D1B12] text-center p-6 overflow-hidden">
            <div className="absolute inset-0 img-skeleton opacity-10" />
            <div className="relative z-10 flex flex-col items-center">
              <span className="text-[#C08A5B] text-2xl mb-2 filter drop-shadow-[0_2px_8px_rgba(192,138,91,0.2)] animate-pulse">☕</span>
              <span className="text-[10px] font-sans text-[#F5E6D3]/40 tracking-[0.25em] uppercase font-semibold mb-1">
                Indian Coffee House
              </span>
              <span className="font-serif italic text-sm text-[#C08A5B] tracking-wide">
                Photo Coming Soon
              </span>
            </div>
          </div>
        ) : (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-[700ms] group-hover:scale-105"
            sizes={item.isFeatured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          />
        )}
        <div className="absolute bottom-0 left-0 h-[3px] bg-[#C08A5B] w-0 transition-all duration-500 ease-out group-hover:w-full z-10" />
      </div>

      <div className={cn(
        "flex flex-col justify-center flex-1",
        item.isFeatured ? "p-8 md:p-10" : "p-6"
      )}>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className={cn(
            "font-serif font-semibold text-[#1B120D] transition-colors duration-200 group-hover:text-[#C08A5B]",
            item.isFeatured ? "text-[28px]" : "text-[22px]"
          )}>
            {item.name}
          </h3>
          {displayTag(item) && (
            <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/60 text-[#2D1B12] text-[11px] font-medium tracking-wide uppercase backdrop-blur-sm border border-white/40">
              {item.tags.includes("VEG") && <span className="w-1.5 h-1.5 rounded-full bg-green-600" />}
              {displayTag(item)}
            </span>
          )}
        </div>
        <p className="text-[15px] text-[#2D1B12]/70 leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}
