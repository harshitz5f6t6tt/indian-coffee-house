"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SPRING_ENTRY } from "@/lib/animations";

interface SlideInProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  delay?: number;
  className?: string;
  as?: React.ElementType;
  stagger?: boolean;
}

export function SlideIn({
  children,
  direction = "up",
  distance = 24,
  delay = 0,
  className,
  as = "div",
  stagger = false,
}: SlideInProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = (motion[as as keyof typeof motion] || motion.div) as React.ComponentType<
    React.ComponentProps<typeof motion.div>
  >;

  const getInitialPosition = () => {
    switch (direction) {
      case "up": return { y: distance };
      case "down": return { y: -distance };
      case "left": return { x: distance };
      case "right": return { x: -distance };
      default: return { y: distance };
    }
  };

  const instantTransition = { duration: 0 };

  const variants = stagger
    ? {
        hidden: { opacity: 0, ...getInitialPosition() },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: prefersReducedMotion ? instantTransition : { ...SPRING_ENTRY, delay },
        },
      }
    : undefined;

  return (
    <Component
      initial={
        prefersReducedMotion
          ? false
          : stagger
            ? undefined
            : { opacity: 0, ...getInitialPosition() }
      }
      whileInView={stagger ? undefined : { opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={
        stagger
          ? undefined
          : prefersReducedMotion
            ? instantTransition
            : { ...SPRING_ENTRY, delay }
      }
      variants={variants}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}
