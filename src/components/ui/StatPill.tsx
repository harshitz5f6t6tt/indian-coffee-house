import { cn } from "@/lib/utils";

interface StatPillProps {
  icon?: string;
  value: string;
  label: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export function StatPill({
  icon,
  value,
  label,
  variant = "secondary",
  className,
}: StatPillProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200",
        {
          "bg-[#C08A5B] text-[#1B120D] shadow-[0_0_0_3px_rgba(192,138,91,0.2)]": variant === "primary",
          "bg-[#2D1B12] text-[#F5E6D3] border border-[#C08A5B]/30 hover:bg-[#3D2B22]": variant === "secondary",
          "bg-transparent text-[#2D1B12] border border-[#C08A5B]/50 hover:bg-[#C08A5B]/10": variant === "ghost",
        },
        className
      )}
    >
      {icon && <span className="text-base">{icon}</span>}
      <span className={variant === "primary" ? "font-bold" : "font-semibold"}>{value}</span>
      <span className={cn(
        variant === "primary" ? "opacity-90" : "opacity-75",
        "font-normal"
      )}>{label}</span>
    </div>
  );
}
