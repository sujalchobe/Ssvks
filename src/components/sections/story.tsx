"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Tile = { src: string; x: number; y: number; w: number; ratio: number; speed: number; shot?: boolean; mobile?: boolean };

/* Painting fragments and real product screenshots, drifting at different depths. */
const TILES: Tile[] = [
  { src: "/art/tiles/face.webp", x: 6, y: 10, w: 12, ratio: 1, speed: 1.15, mobile: true },
  { src: "/art/tiles/musicians.webp", x: 21, y: 60, w: 9, ratio: 0.88, speed: 0.7 },
  { src: "/art/tiles/hands.webp", x: 69, y: 7, w: 16, ratio: 1.54, speed: 1.45, mobile: true },
  { src: "/art/tiles/nobles.webp", x: 85, y: 50, w: 10, ratio: 0.78, speed: 0.85, mobile: true },
  { src: "/art/tiles/sultan.webp", x: 45, y: 86, w: 8, ratio: 0.77, speed: 1.75 },
  { src: "/work/techvortex.webp", x: 2, y: 72, w: 17, ratio: 1.53, speed: 1.05, shot: true, mobile: true },
  { src: "/art/tiles/prince-face.webp", x: 89, y: 14, w: 8, ratio: 0.9, speed: 0.6 },
  { src: "/work/smiley.webp", x: 68, y: 77, w: 15, ratio: 1.49, speed: 1.3, shot: true, mobile: true },
  { src: "/art/tiles/man.webp", x: 31, y: 9, w: 6, ratio: 0.53, speed: 1.9 },
  { src: "/art/tiles/nobles.webp", x: 52, y: -6, w: 12, ratio: 1.22, speed: 1.55 },
  { src: "/work/calculator.webp", x: 10, y: 38, w: 10, ratio: 1.08, speed: 0.75, shot: true },
  { src: "/art/tiles/princess.webp", x: 78, y: 32, w: 9, ratio: 1.01, speed: 1, mobile: true },
];

const LINES = [
  "Built in the city of Ajanta and Ellora.",
  "Hand-written by engineers, never assembled from templates.",
  "Shipped to real businesses, colleges and students.",
];

export function Story() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      gsap.utils.toArray<HTMLElement>("[data-tile]", el).forEach((tile) => {
        const s = Number(tile.dataset.speed || 1);
        tl.fromTo(tile, { y: () => window.innerHeight * 0.6 * s }, { y: () => -window.innerHeight * 0.6 * s, ease: "none", duration: 1 }, 0);
      });
      const lines = gsap.utils.toArray<HTMLElement>("[data-line]", el);
      const seg = 1 / lines.length;
      lines.forEach((line, i) => {
        if (i > 0) tl.fromTo(line, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: seg * 0.22, ease: "power2.out" }, seg * i);
        if (i < lines.length - 1) tl.to(line, { autoAlpha: 0, y: -36, duration: seg * 0.22, ease: "power2.in" }, seg * (i + 1) - seg * 0.24);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} data-section="STORY" className="story relative" aria-label="About SS Code Hub">
      <p className="sr-only">{LINES.join(" ")}</p>
      <div className="story-stage">
        {TILES.map((t) => (
          <div
            key={t.src}
            data-tile
            data-speed={t.speed}
            aria-hidden
            className={cn(
              "absolute w-[max(var(--w),27vw)] will-change-transform md:w-[var(--w)]",
              !t.mobile && "max-md:hidden",
              t.shot ? "overflow-hidden rounded-[6px] border-[3px] border-[#fbf8f1] shadow-[0_18px_40px_-18px_rgba(43,42,39,0.45)]" : "overflow-hidden rounded-[3px] shadow-[0_14px_32px_-18px_rgba(43,42,39,0.4)]",
            )}
            style={{ left: `${t.x}%`, top: `${t.y}%`, aspectRatio: t.ratio, "--w": `${t.w}vw` } as CSSProperties}
          >
            <Image src={t.src} alt="" fill sizes="(min-width: 768px) 18vw, 30vw" className={cn("object-cover", t.shot && "object-top")} />
          </div>
        ))}

        <div className="story-lines pointer-events-none absolute inset-0 grid place-items-center px-[var(--gutter)]" aria-hidden>
          {LINES.map((line) => (
            <p key={line} data-line className="t-display mx-auto max-w-[16ch] text-center text-[clamp(2.1rem,4.4vw,4rem)] !leading-[1.05] [grid-area:1/1]">
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
