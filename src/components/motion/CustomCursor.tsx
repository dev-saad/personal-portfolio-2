"use client";

import { buttonFor } from "@/lib/is-button";
import { SPRING } from "@/lib/motion";
import { useSceneStore } from "@/store/use-scene-store";
import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

type Kind = "default" | "button" | "link" | "card" | "study" | "live" | "text";

/** What the pointer is over decides how the reactor dot behaves. */
function kindOf(target: EventTarget | null): Kind {
  if (!(target instanceof Element)) return "default";
  const tagged = target.closest<HTMLElement>("[data-cursor]");
  if (tagged) return tagged.dataset.cursor as Kind;
  if (target.closest("textarea, select, input:not([type=submit], [type=button], [type=checkbox], [type=radio])")) return "text";
  if (buttonFor(target)) return "button";
  const control = target.closest("a, button, label, summary, [role=button], [role=option], input");
  if (control) {
    // a link wrapping a project screen or product tile reads as a card
    return control.querySelector("img, .core-panel") ? "card" : "link";
  }
  // only the screen itself: the text and the gap between card links must not flash the big brackets
  return target.closest(".core-panel") ? "card" : "default";
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);
  const [down, setDown] = useState(false);
  const [kind, setKind] = useState<Kind>("default");

  const cursorLabel = useSceneStore((s) => s.cursorLabel);
  const cursorPreviewSrc = useSceneStore((s) => s.cursorPreviewSrc);
  const cursorPreviewAlt = useSceneStore((s) => s.cursorPreviewAlt);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, SPRING.cursor);
  const ringY = useSpring(y, SPRING.cursor);

  useEffect(() => {
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setEnabled(fineMq.matches);
      setStill(reduceMq.matches);
    };
    update();
    fineMq.addEventListener("change", update);
    reduceMq.addEventListener("change", update);
    return () => {
      fineMq.removeEventListener("change", update);
      reduceMq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      // the system arrow is hidden only once the dot has a position to take over from
      root.classList.add("reactor-cursor");
      setVisible(true);
      setKind(kindOf(e.target));
    };
    const onOver = (e: PointerEvent) => e.pointerType === "mouse" && setKind(kindOf(e.target));
    const onLeave = () => setVisible(false);
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("reactor-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled || !visible) return null;

  const layer = "rc pointer-events-none fixed left-0 top-0 z-[2147483000] select-none";

  return (
    <>
      <motion.div aria-hidden="true" data-kind={kind} style={still ? { x, y } : { x: ringX, y: ringY }} className={layer}>
        <span className="rc-ring" />
        <span className="rc-mark">↗</span>
      </motion.div>
      <motion.div aria-hidden="true" data-kind={kind} data-down={down || undefined} style={{ x, y }} className={layer}>
        <span className="rc-dot" />
      </motion.div>
      {cursorPreviewSrc || cursorLabel ? (
        <motion.div aria-hidden="true" style={{ x: ringX, y: ringY }} className="pointer-events-none fixed left-0 top-0 z-[2147482999]">
          {cursorPreviewSrc ? (
            <div className="relative h-[108px] w-[172px] -translate-x-1/2 -translate-y-[140px] overflow-hidden rounded-lg border border-border bg-bg shadow-2xl">
              <Image src={cursorPreviewSrc} alt={cursorPreviewAlt || ""} fill sizes="172px" className="object-cover object-top" />
            </div>
          ) : (
            <span className="absolute left-5 top-5 whitespace-nowrap rounded-full bg-accent-bright px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-ink">{cursorLabel}</span>
          )}
        </motion.div>
      ) : null}
    </>
  );
}
