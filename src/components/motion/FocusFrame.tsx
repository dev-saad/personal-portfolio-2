"use client";

import { buttonFor } from "@/lib/is-button";
import { useEffect, useRef, useState } from "react";

const GAP = 5;
const ARM = 9;

/**
 * Camera-focus corners that close around whichever button is hovered or keyboard-focused.
 * It sits outside the button, so the notched clip-path cannot cut it off, and the two
 * notched corners (top left, bottom right) get angled brackets to match.
 */
export default function FocusFrame() {
  const [lock, setLock] = useState<{ el: HTMLElement; id: number; cut: number } | null>(null);
  const [down, setDown] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let current: HTMLElement | null = null;
    let id = 0;
    const set = (el: HTMLElement | null) => {
      // very large controls (full-width rows, big tiles) keep their own hover
      if (el && (el.offsetWidth > 440 || el.offsetHeight > 90 || el.matches(":disabled"))) el = null;
      if (el === current) return;
      current = el;
      const style = el ? getComputedStyle(el) : null;
      const cut = style && style.clipPath !== "none" ? parseFloat(style.getPropertyValue("--cut")) || 0 : 0;
      setLock(el ? { el, id: ++id, cut } : null);
    };
    const over = (e: PointerEvent) => e.pointerType === "mouse" && set(buttonFor(e.target));
    const focus = (e: FocusEvent) => {
      const el = buttonFor(e.target);
      if (el?.matches(":focus-visible")) set(el);
    };
    const clear = () => set(null);
    const press = () => setDown(true);
    const release = () => setDown(false);
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("focusin", focus);
    window.addEventListener("focusout", clear);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    document.documentElement.addEventListener("pointerleave", clear);
    return () => {
      window.removeEventListener("pointerover", over);
      window.removeEventListener("focusin", focus);
      window.removeEventListener("focusout", clear);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      document.documentElement.removeEventListener("pointerleave", clear);
    };
  }, []);

  // follow the button while it is locked: it can scroll, or lean towards the pointer
  useEffect(() => {
    if (!lock) return;
    let raf = 0;
    const follow = () => {
      const node = frame.current;
      if (node) {
        const r = lock.el.getBoundingClientRect();
        node.style.visibility = lock.el.isConnected && r.width ? "visible" : "hidden";
        node.style.transform = `translate3d(${r.left - GAP}px, ${r.top - GAP}px, 0)`;
        node.style.width = `${r.width + GAP * 2}px`;
        node.style.height = `${r.height + GAP * 2}px`;
      }
      raf = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(raf);
  }, [lock]);

  if (!lock) return null;

  const c = lock.cut ? lock.cut + GAP * 0.59 : 0;
  const size = c + ARM;
  const square = `M0 ${ARM} V0 H${ARM}`;
  const notched = c ? `M0 ${size} V${c} L${c} 0 H${size}` : square;

  return (
    <div key={lock.id} ref={frame} aria-hidden="true" data-down={down || undefined} className="ff">
      {/* 5px matches GAP, so these sit on the button's own edges, clear of its cut corners */}
      <span className="ff-edge ff-edge-top" style={{ left: GAP + lock.cut }} />
      <span className="ff-edge ff-edge-bottom" style={{ right: GAP + lock.cut }} />
      {(["tl", "tr", "bl", "br"] as const).map((corner) => {
        const angled = corner === "tl" || corner === "br";
        const box = angled ? size : ARM;
        return (
          <svg key={corner} className={`ff-${corner}`} width={box} height={box}>
            <path d={angled ? notched : square} transform={corner === "tr" ? `translate(${box} 0) scale(-1 1)` : corner === "bl" ? `translate(0 ${box}) scale(1 -1)` : corner === "br" ? `rotate(180 ${box / 2} ${box / 2})` : undefined} />
          </svg>
        );
      })}
    </div>
  );
}
