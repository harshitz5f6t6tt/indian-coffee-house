import { cn } from "@/lib/utils";
import { FadeIn } from "../animations/FadeIn";
import { ReactNode } from "react";

interface SectionHeadingProps {
  label?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  theme?: "dark" | "light";
  className?: string;
}

/**
 * Prevents typographic widows by inserting a non-breaking space
 * before the last word. Safe alternative to dangerouslySetInnerHTML.
 */
function preventWidow(text: string): ReactNode {
  const lastSpaceIndex = text.lastIndexOf(" ");
  if (lastSpaceIndex === -1) return text;

  return (
    <>
      {text.slice(0, lastSpaceIndex)}
      {"\u00A0"}
      {text.slice(lastSpaceIndex + 1)}
    </>
  );
}

export function SectionHeading({
  label,
  heading,
  subheading,
  align = "center",
  theme = "light",
  className,
}: SectionHeadingProps) {
  return (
    <FadeIn delay={0.1} className={cn(
      "flex flex-col",
      align === "center" ? "items-center text-center" : "items-start text-left",
      className
    )}>
      {label && (
        <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#C08A5B] mb-2 font-medium">
          {label}
        </span>
      )}
      
      {/* Safe widow prevention via React node + CSS text-wrap: balance fallback */}
      <h2 className={cn(
        "font-serif text-[37px] md:text-[46px] leading-[1.1] tracking-[-0.01em]",
        theme === "dark" ? "text-[#F5E6D3]" : "text-[#1B120D]",
        label ? "mb-3" : "mb-4"
      )}>
        {preventWidow(heading)}
      </h2>

      {subheading && (
        <>
          {align === "center" && (
            <div className="flex items-center gap-4 mb-4 opacity-70">
              <span className="w-12 h-[1px] bg-current"></span>
              <span className="text-[#C08A5B] text-lg">☕</span>
              <span className="w-12 h-[1px] bg-current"></span>
            </div>
          )}
          <p className={cn(
            "text-[15px] md:text-[17px] leading-[1.6] max-w-2xl",
            theme === "dark" ? "text-white/70" : "text-[#2D1B12]/80",
            align === "left" && "font-serif italic text-lg opacity-80"
          )}>
            {subheading}
          </p>
        </>
      )}
    </FadeIn>
  );
}
