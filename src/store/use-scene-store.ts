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
  setScroll: (payload: SceneScrollPayload) => void;
  setPointer: (payload: ScenePointerPayload) => void;
  setCursor: (label: string | null, variant?: "default" | "pill" | "hidden") => void;
  setActiveProjectAccent: (accent: string | null) => void;
  setWebglReady: (ready: boolean) => void;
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
  setScroll: (payload) => set(payload),
  setPointer: (pointer) => set({ pointer }),
  setCursor: (cursorLabel, cursorVariant = cursorLabel ? "pill" : "default") =>
    set({ cursorLabel, cursorVariant }),
  setActiveProjectAccent: (activeProjectAccent) => set({ activeProjectAccent }),
  setWebglReady: (webglReady) => set({ webglReady }),
}));
