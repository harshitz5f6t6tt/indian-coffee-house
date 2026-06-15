"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BUSINESS_INFO } from "@/lib/constants";
import { Button } from "../ui/Button";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Our Story", href: "#about" },
    { label: "Why Us", href: "#why-us" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "bg-[#1B120D]/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
        )}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex flex-col group">
            <div className="flex items-center gap-2">
              <span className="font-serif text-[22px] font-semibold text-[#F5E6D3] transition-colors group-hover:text-white">
                {BUSINESS_INFO.name}
              </span>
              <span className="text-[#C08A5B] text-xl">☕</span>
            </div>
            <span className="text-[10px] font-sans text-[#F5E6D3]/60 uppercase tracking-widest mt-0.5">
              Unchahar • Est. 1985
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative text-[13px] font-medium uppercase tracking-[0.05em] text-[#F5E6D3] hover:text-white transition-colors"
              >
                {link.label}
                {/* Reveal Line: draws left-to-right */}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C08A5B] transition-all duration-300 ease-out group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button href={BUSINESS_INFO.phoneLink} size="sm">
              Call Now &rarr;
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 -mr-2 text-[#F5E6D3]"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <div className="space-y-1.5 w-6">
              <span className="block w-full h-[2px] bg-current" />
              <span className="block w-4 h-[2px] bg-current" />
            </div>
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        links={links}
      />
    </>
  );
}
