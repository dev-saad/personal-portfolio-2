"use client";

import BootSequence from "@/components/arc/BootSequence";
import PowerGauge from "@/components/arc/PowerGauge";
import RepulsorFX from "@/components/arc/RepulsorFX";
import CustomCursor from "@/components/motion/CustomCursor";
import ScrollProgressBar from "@/components/motion/ScrollProgressBar";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import SmoothScrollProvider from "./SmoothScrollProvider";

export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="arc-theme"
      disableTransitionOnChange={false}
    >
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <SmoothScrollProvider>
            <ScrollProgressBar />
            <CustomCursor />
            <BootSequence />
            <RepulsorFX />
            <PowerGauge />
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "var(--surface-contrast)",
                  color: "var(--ink-on-contrast)",
                  border: "1px solid var(--border)",
                  fontFamily: "var(--font-sans)",
                },
              }}
            />
          </SmoothScrollProvider>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
