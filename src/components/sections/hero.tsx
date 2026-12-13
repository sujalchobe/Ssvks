"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { trusted } from "@/lib/content";
import { scrollToId } from "@/lib/motion";
import { ART, workPath } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { useUI } from "@/components/chrome/ui-store";
import { Magnetic } from "@/components/ui/primitives";
import { DigitalDust } from "@/components/ui/digital-dust";

const MARKS = ["/studio/smiley-logo.webp", "/studio/temple-logo.webp", "/studio/vlsi-logo.webp"];
const ART_MASK: CSSProperties = {
  WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 16%), linear-gradient(to bottom, transparent 0%, #000 9%)",
  maskImage: "linear-gradient(to right, transparent 0%, #000 16%), linear-gradient(to bottom, transparent 0%, #000 9%)",
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
};

export function Hero() {
  const { open } = useUI();
  const art = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // The painted laptop screen: particles are born at its left edge.
  const emitter = useCallback(() => {
    const el = art.current;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return new DOMRect(r.left + r.width * 0.462, r.top + r.height * 0.43, r.width * 0.04, r.height * 0.26);
  }, []);

  return (
    <section id="top" data-section="HERO" className="theme-parchment relative isolate overflow-hidden">
      <div className="relative flex min-h-[100svh] flex-col pt-[var(--nav-h)] lg:min-h-[max(780px,100svh)]">
        <div className="shell relative z-[3] pt-10 sm:pt-14 lg:pt-[clamp(64px,10vh,124px)]">
          <span aria-hidden className="block h-px w-16 bg-hair-2" />
          <h1 className="mt-8">
            <span className="block max-w-[36ch] text-[14px] font-medium leading-snug text-fg-2 sm:text-[15px]">
              Web, app &amp; AI development studio in Chhatrapati Sambhajinagar
            </span>
            <span data-kin className={cn("hero-title t-display mt-5 block max-w-[9.6ch]", shown && "is-in")}>
              {["Vision,", "engineered."].map((word, i) => (
                <span key={word}>
                  <span className="kin-w">
                    <span style={{ "--i": i * 2 } as CSSProperties}>{word}</span>
                  </span>{" "}
                </span>
              ))}
            </span>
          </h1>
          <p className="lede mt-7 max-w-[25ch] sm:max-w-[30ch]">Software engineered for sub-second speed and commercial scale.</p>
          <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-fg-2 sm:text-[16px]">
            Turning ambitious business visions into custom web platforms, Flutter apps, and AI systems—zero CMS bloat.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <button type="button" className="btn btn-solid" onClick={() => open({ type: "project" })}>
                Start a project
              </button>
            </Magnetic>
            <button type="button" className="btn" onClick={() => scrollToId("work", -80)}>
              See the work
            </button>
          </div>

          <div className="mt-9 flex items-center gap-3 lg:hidden">
            <span className="flex shrink-0 -space-x-2" aria-hidden>
              {MARKS.map((m) => (
                <span key={m} className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-parchment bg-[#fbf8f1]">
                  <Image src={m} alt="" fill sizes="36px" className="object-contain grayscale" />
                </span>
              ))}
            </span>
            <p className="text-[13px] leading-snug text-fg-2">
              Trusted by{" "}
              {trusted.map((t, i) => (
                <span key={t.name}>
                  <Link href={workPath(t.lab)} className="text-fg underline-offset-2 hover:underline">
                    {t.name}
                  </Link>
                  {i < trusted.length - 2 ? ", " : i === trusted.length - 2 ? " and " : ""}
                </span>
              ))}
            </p>
          </div>

          <div className="mt-16 hidden max-w-[560px] lg:block">
            <p className="text-[13px] text-fg-2">Trusted by</p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
              {trusted.map((t, i) => (
                <li key={t.name}>
                  <Link href={workPath(t.lab)} className="group flex items-center gap-2.5" data-cursor="View project">
                    <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-hair bg-[#fbf8f1]">
                      <Image src={MARKS[i]} alt="" fill sizes="36px" className="object-contain grayscale" />
                    </span>
                    <span className="font-display text-[17px] leading-tight tracking-[-0.02em] underline-offset-4 group-hover:underline">{t.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative z-[1] mt-12 flex-1 overflow-hidden lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[min(66vw,1180px)] lg:flex-none lg:overflow-visible">
          <div ref={art} className="relative ml-[-10%] aspect-[1248/832] w-[125%] sm:ml-0 sm:w-full" style={ART_MASK}>
            <Image src={ART.hero.src} alt={ART.hero.alt} fill priority sizes="(min-width: 1024px) 66vw, 125vw" className="object-cover" />
          </div>
        </div>

        <DigitalDust emitter={emitter} className="pointer-events-none absolute inset-0 z-[2] h-full w-full" />

      </div>
    </section>
  );
}
