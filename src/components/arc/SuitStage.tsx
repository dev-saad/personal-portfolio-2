import type { ReactNode } from "react";

/** Gold corner frame around the hero portrait. */
export default function SuitStage({ children }: { children: ReactNode }) {
  return <div className="hud-frame">{children}</div>;
}
