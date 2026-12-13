"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "@/lib/motion";
import { useUI } from "@/components/chrome/ui-store";

const WORDS = [
  { text: "Software", indent: "0%", from: -1 },
  { text: "that", indent: "44%", from: 1 },
  { text: "feels", indent: "24%", from: -1 },
  { text: "handcrafted.", indent: "4%", from: 1 },
];
const TILES = [
  { src: "/art/tiles/princess.webp", left: "70%", top: "2%", w: "15vw", ratio: 1.12, speed: 0.7 },
  { src: "/art/tiles/man.webp", left: "17%", top: "27%", w: "8vw", ratio: 0.53, speed: 1.2 },
  { src: "/art/tiles/musicians.webp", left: "80%", top: "47%", w: "11vw", ratio: 0.88, speed: 0.9 },
  { src: "/art/tiles/dust.webp", left: "4%", top: "76%", w: "13vw", ratio: 1.63, speed: 1.4 },
];

export function Handcrafted() {
  const { open } = useUI();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-word]", el).forEach((w) => {
        gsap.fromTo(
          w,
          { xPercent: Number(w.dataset.from) * 18 },
          { xPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center 55%", scrub: 0.6 } },
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-drift]", el).forEach((t) => {
        const s = Number(t.dataset.drift || 1);
        gsap.fromTo(t, { y: 120 * s }, { y: -120 * s, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} data-section="STATEMENT" className="relative overflow-hidden py-24 lg:py-36" aria-labelledby="handcrafted-title">
      {TILES.map((t) => (
        <div
          key={t.src}
          data-drift={t.speed}
          aria-hidden
          className="absolute hidden overflow-hidden rounded-[4px] shadow-[0_18px_40px_-20px_rgba(43,42,39,0.45)] will-change-transform md:block"
          style={{ left: t.left, top: t.top, width: t.w, aspectRatio: t.ratio } as CSSProperties}
        >
          <Image src={t.src} alt="" fill sizes="16vw" className="object-cover" />
        </div>
      ))}
      <h2 id="handcrafted-title" className="shell relative">
        <span className="sr-only">Software that feels handcrafted.</span>
        {WORDS.map((w) => (
          <span key={w.text} aria-hidden className="block" style={{ paddingLeft: w.indent }}>
            <span data-word data-from={w.from} className="t-display inline-block text-[clamp(3.6rem,13.5vw,13.5rem)] !leading-[0.92] tracking-[-0.055em] will-change-transform">
              {w.text}
            </span>
          </span>
        ))}
      </h2>
      <div className="shell relative mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-end">
        <p className="max-w-[34ch] text-[16px] leading-relaxed text-fg-2 sm:text-right">Every line written for your business, by the people you talk to.</p>
        <button type="button" className="btn btn-solid shrink-0" onClick={() => open({ type: "project" })}>
          Start a project
        </button>
      </div>
    </section>
  );
}
