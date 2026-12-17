export type CharacterReaction =
  | "idle"
  | "happy"
  | "surprised"
  | "wink"
  | "sleepy"
  | "thinking";

export interface CharacterConfig {
  image: string;
  reactionImages: Record<CharacterReaction, string>;
  reaction: CharacterReaction;
  followMouse: boolean;
  followStrength: number;
  float: boolean;
  bubble: string;
  glow: string;
  size: number;
}

/**
 * Portfolio Character v3 configuration.
 * Idle uses the base transparent portrait; happy, wink, surprised, thinking,
 * and sleepy map to dedicated transparent expression portraits in public/images/reactions/.
 */
export const characterConfig: CharacterConfig = {
  image: "/images/character.webp",
  reactionImages: {
    idle: "/images/character.webp",
    happy: "/images/reactions/happy.webp",
    wink: "/images/reactions/wink.webp",
    surprised: "/images/reactions/surprised.webp",
    thinking: "/images/reactions/thinking.webp",
    sleepy: "/images/reactions/sleepy.webp",
  },
  reaction: "idle",
  followMouse: false,
  followStrength: 14,
  float: true,
  bubble: "",
  glow: "var(--accent)",
  size: 320,
};

export const CHARACTER_REACTIONS: ReadonlyArray<{
  id: CharacterReaction;
  label: string;
  caption: string;
  bubbleText: string;
  motion: {
    y: number;
    scale: number;
    rot: number;
    speed: number;
  };
}> = [
  {
    id: "idle",
    label: "Idle",
    caption: "Calm & attentive",
    bubbleText: "",
    motion: { y: 0, scale: 1, rot: 0, speed: 1 },
  },
  {
    id: "happy",
    label: "Happy",
    caption: "Ready to ship",
    bubbleText: "Let's build something sharp!",
    motion: { y: -8, scale: 1.03, rot: -1.5, speed: 2.2 },
  },
  {
    id: "wink",
    label: "Wink",
    caption: "Detail obsessed",
    bubbleText: "Pixel-accurate UI.",
    motion: { y: 0, scale: 1.02, rot: 3.5, speed: 1 },
  },
  {
    id: "surprised",
    label: "Surprised",
    caption: "60fps motion",
    bubbleText: "Whoa — smooth!",
    motion: { y: -5, scale: 1.06, rot: 0, speed: 1 },
  },
  {
    id: "thinking",
    label: "Thinking",
    caption: "Architecting UX",
    bubbleText: "Designing the layout...",
    motion: { y: 2, scale: 1, rot: -5, speed: 0.7 },
  },
  {
    id: "sleepy",
    label: "Sleepy",
    caption: "Late-night deploy",
    bubbleText: "Deploying at 2 AM...",
    motion: { y: 6, scale: 0.98, rot: -3, speed: 0.4 },
  },
];
