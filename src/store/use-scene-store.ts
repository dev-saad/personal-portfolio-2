import {
  characterConfig,
  type CharacterReaction,
} from "@/config/character.config";
import { create } from "zustand";

export interface SceneScrollPayload {
  scrollY: number;
  scrollProgress: number;
  scrollVelocity: number;
  scrollDirection: "up" | "down";
  isHeaderSticky: boolean;
}

export interface ScenePointerPayload {
  x: number;
  y: number;
  clientX: number;
  clientY: number;
}

interface SceneStoreState {
  scrollY: number;
  scrollProgress: number;
  scrollVelocity: number;
  scrollDirection: "up" | "down";
  isHeaderSticky: boolean;
  pointer: ScenePointerPayload;
  cursorLabel: string | null;
  cursorVariant: "default" | "pill" | "hidden";
  activeProjectAccent: string | null;
  webglReady: boolean;
  characterReaction: CharacterReaction;
  followMouse: boolean;
  characterBubble: string;
  setScroll: (payload: SceneScrollPayload) => void;
  setPointer: (payload: ScenePointerPayload) => void;
  setCursor: (label: string | null, variant?: "default" | "pill" | "hidden") => void;
  setActiveProjectAccent: (accent: string | null) => void;
  setWebglReady: (ready: boolean) => void;
  setCharacterReaction: (reaction: CharacterReaction) => void;
  setFollowMouse: (follow: boolean) => void;
  setCharacterBubble: (bubble: string) => void;
}

export const useSceneStore = create<SceneStoreState>((set) => ({
  scrollY: 0,
  scrollProgress: 0,
  scrollVelocity: 0,
  scrollDirection: "up",
  isHeaderSticky: false,
  pointer: { x: 0, y: 0, clientX: -100, clientY: -100 },
  cursorLabel: null,
  cursorVariant: "default",
  activeProjectAccent: null,
  webglReady: false,
  characterReaction: characterConfig.reaction,
  followMouse: characterConfig.followMouse,
  characterBubble: characterConfig.bubble,
  setScroll: (payload) => set(payload),
  setPointer: (pointer) => set({ pointer }),
  setCursor: (cursorLabel, cursorVariant = cursorLabel ? "pill" : "default") =>
    set({ cursorLabel, cursorVariant }),
  setActiveProjectAccent: (activeProjectAccent) => set({ activeProjectAccent }),
  setWebglReady: (webglReady) => set({ webglReady }),
  setCharacterReaction: (characterReaction) => set({ characterReaction }),
  setFollowMouse: (followMouse) => set({ followMouse }),
  setCharacterBubble: (characterBubble) => set({ characterBubble }),
}));
