export const SPRING_ENTRY = {
  type: "spring" as const,
  stiffness: 100,
  damping: 20,
  mass: 1,
};

export const SPRING_HOVER = {
  type: "spring" as const,
  stiffness: 300,
  damping: 18,
};

export const SPRING_STAGGER_CHILD = {
  type: "spring" as const,
  stiffness: 100,
  damping: 20,
  mass: 1,
};

export const STAGGER_DELAY = 0.05;

export const HOVER_DURATION = 0.25;
