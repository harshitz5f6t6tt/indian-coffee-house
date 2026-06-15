"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { MenuCard } from "../ui/MenuCard";
import { menuItems } from "@/data/menu";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(menuItems.map((item) => item.category)))];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = useMemo(
    () =>
      activeCategory === "All"
        ? menuItems
        : menuItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="menu" className="py-24 md:py-32 bg-[#F8F4EE] cursor-coffee">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-20">
        
        <SectionHeading
          label="Menu"
          heading="Our Signature Dishes."
          subheading="Craving-inducing classics made fresh to order."
          className="mb-12 md:mb-16"
        />

        <div className="flex items-center justify-center gap-2 mb-12 md:mb-16 overflow-x-auto hide-scrollbar px-4">
          <div className="inline-flex items-center gap-1.5 bg-white/60 backdrop-blur-md rounded-2xl p-1.5 border border-white/40 shadow-sm">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "relative px-5 py-2.5 text-[13px] font-medium tracking-wide uppercase rounded-xl transition-colors duration-200",
                  activeCategory === category
                    ? "text-white"
                    : "text-[#2D1B12]/70 hover:text-[#1B120D]"
                )}
              >
                {activeCategory === category && (
                  <motion.span
                    layoutId="activePill"
                    className="absolute inset-0 bg-[#1B120D] rounded-xl"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{category}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.05,
                  delayChildren: 0.1,
                },
              },
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className={item.isFeatured ? "md:col-span-2" : "col-span-1"}
              >
                <MenuCard item={item} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 90,
            damping: 22,
            mass: 0.8,
            delay: 0.4,
          }}
          className="mt-16 text-center"
        >
          <Button variant="ghost" className="border-[#C08A5B] text-[#1B120D] hover:bg-[#C08A5B] hover:text-white hover:border-[#C08A5B] hover:shadow-none">
            View Full Menu
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
