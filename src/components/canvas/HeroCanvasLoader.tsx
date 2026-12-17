"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => <StaticContourFallback />,
});

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully downgrade to static architectural contour fallback
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticContourFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div className="size-72 rounded-full border border-accent/25 bg-[radial-gradient(circle_at_35%_35%,oklch(0.74_0.12_155/0.22),transparent_68%)] sm:size-96" />
      <div className="absolute size-52 rounded-full border border-border sm:size-72" />
      <div className="absolute size-32 rounded-full border border-accent/35 sm:size-44" />
    </div>
  );
}

const emptySubscribe = () => () => {};

function getCanRenderWebGL(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function HeroCanvasLoader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canRenderWebGL = useSyncExternalStore(
    emptySubscribe,
    getCanRenderWebGL,
    () => false
  );
  const [isVisible, setIsVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    if (!canRenderWebGL) return;

    const onVisibility = () => {
      setIsVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    const node = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (node) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setIsVisible(
            entry.isIntersecting && document.visibilityState === "visible"
          );
        },
        { threshold: 0.05 }
      );
      observer.observe(node);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, [canRenderWebGL]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-[320px] w-full sm:h-[400px] lg:h-[520px]"
    >
      {canRenderWebGL && !contextLost ? (
        <WebGLErrorBoundary fallback={<StaticContourFallback />}>
          <SceneCanvas
            active={isVisible}
            onContextLost={() => setContextLost(true)}
          />
        </WebGLErrorBoundary>
      ) : (
        <StaticContourFallback />
      )}
    </div>
  );
}
