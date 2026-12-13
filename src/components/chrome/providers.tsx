"use client";

import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger, setLenis } from "@/lib/motion";
import { UIProvider } from "./ui-store";

function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    const configure = () => {
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy(); lenis = null; tick = null; setLenis(null);
      document.documentElement.classList.toggle("motion", !media.matches);
      if (media.matches) return;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      const instance = lenis;
      tick = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };
    configure(); media.addEventListener("change", configure);
    return () => { if (tick) gsap.ticker.remove(tick); lenis?.destroy(); setLenis(null); media.removeEventListener("change", configure); };
  }, []);
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user"><UIProvider><SmoothScroll />{children}</UIProvider></MotionConfig>;
}
