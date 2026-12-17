export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SPRING_MAGNETIC = {
  type: "spring" as const,
  stiffness: 320,
  damping: 24,
  mass: 0.6,
};

export const SPRING_CURSOR = {
  type: "spring" as const,
  stiffness: 460,
  damping: 32,
  mass: 0.35,
};

export const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 380,
  damping: 30,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;
