"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { NoiseOverlay } from "../ui/NoiseOverlay";
import { Navigation } from "./Navigation";

export function MainLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      // @ts-ignore
      syncTouch: true,
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <NoiseOverlay />
      <Navigation />
      <main className="relative w-full flex flex-col">{children}</main>
    </>
  );
}
