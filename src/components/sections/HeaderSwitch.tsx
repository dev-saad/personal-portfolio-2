"use client";

import HudHeader from "./HudHeader";
import Navbar from "./Navbar";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

// Preview-only: ?header=a or ?header=b shows a proposed header; it is remembered for the tab.
function read() {
  const q = new URLSearchParams(window.location.search).get("header");
  if (q) sessionStorage.setItem("header-preview", q);
  return q ?? sessionStorage.getItem("header-preview") ?? "";
}

export default function HeaderSwitch() {
  const choice = useSyncExternalStore(noop, read, () => "");
  return choice === "a" || choice === "b" ? <HudHeader variant={choice} /> : <Navbar />;
}
