"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StaggerChildrenProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
  as?: React.ElementType;
}

export function StaggerChildren({
  children,
  staggerDelay = 0.05,
  className,
  as = "div",
}: StaggerChildrenProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = (motion[as as keyof typeof motion] || motion.div) as React.ComponentType<
    React.ComponentProps<typeof motion.div>
  >;

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      variants={{
        visible: {
          transition: {
            staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}
