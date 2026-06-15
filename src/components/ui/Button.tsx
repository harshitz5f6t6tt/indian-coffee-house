"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import * as React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, ...props }, ref) => {
    
    const classes = cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md font-semibold transition-all duration-200",
      "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C08A5B]",
      "disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
      "active:scale-[0.98]",
      {
        "bg-[#C08A5B] text-[#1B120D] hover:brightness-110 hover:scale-[1.01]": variant === "primary",
        "bg-[#1B120D] text-[#F5E6D3] hover:brightness-125 hover:scale-[1.01]": variant === "secondary",
        "border border-white/30 text-white hover:border-white/50 hover:shadow-[0_0_0_3px_rgba(255,255,255,0.15)] hover:scale-[1.01]": variant === "ghost",
        "border border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 hover:shadow-[0_0_0_4px_rgba(37,211,102,0.2)] hover:scale-[1.01]": variant === "whatsapp",
        
        "h-9 px-4 py-2 text-sm": size === "sm",
        "h-11 px-6 py-2 text-[15px]": size === "md",
        "h-[52px] px-8 py-3 text-base": size === "lg",
      },
      className
    );

    if (href) {
      const isExternal = href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:');
      if (isExternal) {
        return (
          <a href={href} className={classes} target={href.startsWith('http') ? "_blank" : undefined} rel={href.startsWith('http') ? "noopener noreferrer" : undefined}>
            {props.children}
          </a>
        );
      }
      return (
        <Link href={href} className={classes}>
          {props.children}
        </Link>
      );
    }
    
    return (
      <button ref={ref} className={classes} {...props} />
    );
  }
);
Button.displayName = "Button";
