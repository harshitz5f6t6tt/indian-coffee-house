"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SPRING_ENTRY } from "@/lib/animations";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: React.ElementType;
}

export function FadeIn({
  children,
  delay = 0,
  className,
  as = "div",
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = (motion[as as keyof typeof motion] || motion.div) as React.ComponentType<
    React.ComponentProps<typeof motion.div>
  >;

  return (
    <Component
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { ...SPRING_ENTRY, delay }
      }
      className={cn(className)}
    >
      {children}
    </Component>
  );
}
