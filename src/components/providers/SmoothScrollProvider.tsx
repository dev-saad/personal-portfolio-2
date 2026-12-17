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
  const anchorYRef = useRef(0);
  const headerHiddenRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const computeHeaderHidden = (scroll: number, dir: "up" | "down") => {
      if (scroll <= 160) {
        anchorYRef.current = scroll;
        headerHiddenRef.current = false;
        return false;
      }
      const delta = scroll - anchorYRef.current;
      if (dir === "down" && scroll > 340 && delta > 28) {
        headerHiddenRef.current = true;
        anchorYRef.current = scroll;
      } else if (dir === "up" && delta < -18) {
        headerHiddenRef.current = false;
        anchorYRef.current = scroll;
      } else if (
        (dir === "down" && delta < 0) ||
        (dir === "up" && delta > 0)
      ) {
        anchorYRef.current = scroll;
      }
      return headerHiddenRef.current;
    };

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

    const handleScrollToTop = () => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.05 });
      } else {
        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }
    };

    const handleScrollToTarget = (e: Event) => {
      const detail = (e as CustomEvent<{ target?: string; offset?: number }>)
        .detail;
      const target = detail?.target;
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          duration: 1.05,
          offset: detail.offset ?? 0,
        });
      } else {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("lenis-scroll-top", handleScrollToTop);
    window.addEventListener("lenis-scroll-to", handleScrollToTarget);

    const footerEl = document.querySelector("footer");
    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        ([entry]) => {
          useSceneStore.getState().setIsInFooter(entry.isIntersecting);
        },
        { threshold: 0.2 }
      );
      footerObserver.observe(footerEl);
    }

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
          isHeaderHidden: computeHeaderHidden(y, dir),
        });
      };

      window.addEventListener("scroll", handleNativeScroll, { passive: true });
      handleNativeScroll();
      return () => {
        footerObserver?.disconnect();
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("lenis-scroll-top", handleScrollToTop);
        window.removeEventListener("lenis-scroll-to", handleScrollToTarget);
        window.removeEventListener("scroll", handleNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
      anchors: { duration: 1.05 },
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ({ scroll, limit, velocity, direction }) => {
      ScrollTrigger.update();
      const dir = direction >= 0 && scroll > 64 ? "down" : "up";
      useSceneStore.getState().setScroll({
        scrollY: scroll,
        scrollProgress: limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0,
        scrollVelocity: velocity,
        scrollDirection: dir,
        isHeaderSticky: scroll > 32,
        isHeaderHidden: computeHeaderHidden(scroll, dir),
      });
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      footerObserver?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("lenis-scroll-top", handleScrollToTop);
      window.removeEventListener("lenis-scroll-to", handleScrollToTarget);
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
    anchorYRef.current = 0;
    headerHiddenRef.current = false;
    useSceneStore.getState().setCursor(null, "default");
    useSceneStore.getState().setIsInFooter(false);
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
