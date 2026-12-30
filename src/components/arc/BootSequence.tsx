"use client";

import { useEffect, useState } from "react";
import ArcReactor from "./ArcReactor";

/** Short power-up overlay, once per session. Skipped for reduced motion; any key or tap dismisses it. */
export default function BootSequence() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("arc-booted")) return;
    const start = window.setTimeout(() => setShow(true), 0);
    const end = window.setTimeout(() => done(), 1500);
    const done = () => {
      sessionStorage.setItem("arc-booted", "1");
      setShow(false);
    };
    window.addEventListener("keydown", done, { once: true });
    window.addEventListener("pointerdown", done, { once: true });
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(end);
      window.removeEventListener("keydown", done);
      window.removeEventListener("pointerdown", done);
    };
  }, []);

  if (!show) return null;

  return (
    <div aria-hidden="true" className="arc-boot">
      <div className="w-44 sm:w-56">
        <ArcReactor />
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.4em]">Powering up</p>
      <span className="arc-boot-bar" />
    </div>
  );
}
