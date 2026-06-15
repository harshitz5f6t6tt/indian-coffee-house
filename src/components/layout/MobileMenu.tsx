"use client";

import { useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BUSINESS_INFO } from "@/lib/constants";
import { X } from "lucide-react";
import { Button } from "../ui/Button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

export function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-black/60 backdrop-blur-md z-[60] transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 w-[300px] max-w-[80vw] bg-[#1B120D] z-[70] p-8 flex flex-col transition-transform duration-400 ease-[0.16,1,0.3,1]",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#F5E6D3]/60 hover:text-white"
        >
          <X size={28} />
        </button>

        <nav className="mt-16 flex flex-col gap-8">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="text-[#F5E6D3] text-2xl font-serif"
              style={{
                transitionProperty: "opacity, transform",
                transitionDuration: "400ms",
                transitionTimingFunction: "ease",
                transitionDelay: isOpen ? `${100 + i * 50}ms` : "0ms",
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(10px)",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-4" style={{
          transitionProperty: "opacity",
          transitionDuration: "400ms",
          transitionTimingFunction: "ease",
          transitionDelay: isOpen ? "400ms" : "0ms",
          opacity: isOpen ? 1 : 0,
        }}>
          <Button href={BUSINESS_INFO.phoneLink} className="w-full">
            Call Now
          </Button>
          <Button href={BUSINESS_INFO.whatsappLink} variant="whatsapp" className="w-full">
            WhatsApp Us
          </Button>
        </div>
      </div>
    </>
  );
}
