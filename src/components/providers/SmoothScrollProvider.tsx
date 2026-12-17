"use client";

import { useSceneStore } from "@/store/use-scene-store";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const lastScrollYRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      useSceneStore.getState().setPointer({
        x: nx,
        y: ny,
        clientX: e.clientX,
        clientY: e.clientY,
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    if (reduceMotion) {
      const handleNativeScroll = () => {
        const y = window.scrollY;
        const limit =
          document.documentElement.scrollHeight - window.innerHeight;
        const dir = y > lastScrollYRef.current && y > 64 ? "down" : "up";
        lastScrollYRef.current = y;
        useSceneStore.getState().setScroll({
          scrollY: y,
          scrollProgress: limit > 0 ? y / limit : 0,
          scrollVelocity: 0,
          scrollDirection: dir,
          isHeaderSticky: y > 32,
        });
      };

      window.addEventListener("scroll", handleNativeScroll, { passive: true });
      handleNativeScroll();
      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("scroll", handleNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ({ scroll, limit, velocity, direction }) => {
      ScrollTrigger.update();
      useSceneStore.getState().setScroll({
        scrollY: scroll,
        scrollProgress: limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0,
        scrollVelocity: velocity,
        scrollDirection: direction >= 0 && scroll > 64 ? "down" : "up",
        isHeaderSticky: scroll > 32,
      });
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    useSceneStore.getState().setCursor(null, "default");
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
