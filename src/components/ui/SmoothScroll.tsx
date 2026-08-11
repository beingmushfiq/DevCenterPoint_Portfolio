"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    let destroyed = false;

    async function init() {
      try {
        const { default: Lenis } = await import("lenis");
        const { gsap, ScrollTrigger } = await import("@/lib/gsap");

        if (destroyed) return;

        const lenis = new Lenis({
          duration: 1.1,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          touchMultiplier: 2,
        });

        // Connect Lenis scroll to GSAP's ticker so ScrollTrigger stays in sync
        lenis.on("scroll", ScrollTrigger.update);

        gsap.ticker.add((time: number) => {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        return () => {
          lenis.destroy();
          gsap.ticker.remove((time: number) => lenis.raf(time * 1000));
        };
      } catch {
        // Lenis failed — browser's native smooth scroll takes over
      }
    }

    const cleanup = init();

    return () => {
      destroyed = true;
      cleanup.then((fn) => fn?.());
    };
  }, []);

  return null;
}
