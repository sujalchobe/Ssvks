"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { folioPreviews } from "@/lib/folio-previews";
import type { Folio } from "@/lib/folios";
import { gsap } from "@/lib/motion";
import type { ServicePage } from "@/lib/seo";
import { cn, inr } from "@/lib/utils";
import { useUI } from "@/components/chrome/ui-store";
import { prewarmFolio } from "./inspect-print";
import { ProofGlyph } from "./proof-glyph";

/**
 * Live 60fps halftone pixel-cluster field — channels Contra Labs' breathing square-dot
 * shimmer over classical paintings. Pauses off-screen and in background tabs; static under
 * prefers-reduced-motion.
 */
function HalftoneShimmer({ seed, active }: { seed: number; active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const ptr = useRef({ x: -1e4, y: -1e4, inside: false });
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Deterministic clusters positioned across sky / margins
    let s = (seed * 9301 + 49297) >>> 0;
    const rand = () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };

    type Dot = { nx: number; ny: number; phase: number; speed: number; base: number; size: number };
    const dots: Dot[] = [];
    const clusterCount = 6;
    for (let k = 0; k < clusterCount; k++) {
      const cx = 0.14 + rand() * 0.72;
      const cy = 0.12 + rand() * 0.68;
      const cols = 6 + Math.floor(rand() * 5);
      const rows = 5 + Math.floor(rand() * 4);
      const phase = rand() * Math.PI * 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const dx = (c - (cols - 1) / 2) / (cols / 2);
          const dy = (r - (rows - 1) / 2) / (rows / 2);
          const falloff = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 0.92);
          if (rand() > falloff * 0.85) continue;
          dots.push({
            nx: cx + (c - cols / 2) * 0.017,
            ny: cy + (r - rows / 2) * 0.021,
            phase: phase + (c + r) * 0.25,
            speed: 0.9 + rand() * 0.8,
            base: falloff * (0.2 + rand() * 0.28),
            size: 2.2 + rand() * 1.4,
          });
        }
      }
    }

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);
      const veiled = activeRef.current;
      const rgb = veiled ? "244,236,220" : "244,236,220";
      const px = ptr.current.x;
      const py = ptr.current.y;
      const inside = ptr.current.inside;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const x = d.nx * w;
        const y = d.ny * h;
        const wave = reduce ? 0.65 : 0.45 + 0.55 * Math.sin(t * d.speed + d.phase);
        let boost = 0;
        if (inside && !reduce) {
          const dist = Math.hypot(x - px, y - py);
          if (dist < 130) boost = (1 - dist / 130) * 0.45;
        }
        const alpha = Math.min(0.85, (d.base * wave + boost) * (veiled ? 0.65 : 1));
        if (alpha < 0.03) continue;
        ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
        ctx.fillRect(x, y, d.size, d.size);
      }
      if (running) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    draw(performance.now());

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting && !document.hidden ? start() : stop()), { rootMargin: "100px" });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(performance.now());
    });
    ro.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    const parent = canvas.parentElement;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.current = { x: e.clientX - r.left, y: e.clientY - r.top, inside: true };
    };
    const onLeave = () => {
      ptr.current.inside = false;
    };
    parent?.addEventListener("pointermove", onMove, { passive: true });
    parent?.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      parent?.removeEventListener("pointermove", onMove);
      parent?.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [seed]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-[2] h-full w-full" />;
}

export function ContraServiceCard({ folio, service, index }: { folio: Folio; service: ServicePage; index: number }) {
  const { open } = useUI();
  const cardRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);
  const active = hovered || tapped;

  // Single-layer smooth GSAP ScrollTrigger parallax — zero rAF/CSS conflict, zero double-vision!
  useEffect(() => {
    const card = cardRef.current;
    const media = mediaRef.current;
    if (!card || !media) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        media,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, []);

  const priceMeta = service.priceFrom ? `From ${inr(service.priceFrom)} · 5–10 days · 50% advance` : "Custom quote · 5–10 days · Scoped to fit";

  return (
    <article
      ref={cardRef}
      data-active={active}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setHovered(true);
          prewarmFolio(folio);
        }
      }}
      onPointerLeave={() => setHovered(false)}
      onClick={(e) => {
        // Touch-friendly reveal toggle when tapping the card background (ignoring button/link clicks)
        if ((e.target as HTMLElement).closest("a, button")) return;
        setTapped((v) => !v);
      }}
      className="contra-card group relative isolate min-h-[388px] aspect-[0.94/1] overflow-hidden rounded-[8px] sm:min-h-0 sm:aspect-[1.16/1]"
      style={{ backgroundColor: folio.paper }}
    >
      {/* Full-bleed painting with clean single-layer scroll parallax */}
      <div ref={mediaRef} className="contra-card-media absolute -inset-x-0 -inset-y-[7%] z-0 will-change-transform">
        <Image
          src={folio.art}
          alt={folio.alt}
          fill
          placeholder="blur"
          blurDataURL={folioPreviews[folio.id].edition}
          sizes="(min-width: 768px) 46vw, 94vw"
          className="contra-card-img object-cover"
        />
      </div>

      {/* Subtle idle readability scrims (top + bottom) */}
      <span aria-hidden className="contra-card-scrim pointer-events-none absolute inset-0 z-[1]" />

      {/* Velvety Contra-Labs sage-mist hover veil */}
      <span aria-hidden className="contra-card-veil pointer-events-none absolute inset-0 z-[1]" />

      {/* Live 60fps shimmering square-dot halftone clusters */}
      <HalftoneShimmer seed={index + 17} active={active} />

      {/* Foreground editorial content */}
      <div className="relative z-[3] flex h-full flex-col justify-between p-5 sm:p-8 lg:p-9">
        <div className="flex items-start justify-between gap-4">
          <p className="contra-card-eyebrow t-mono">{service.cardLabel}</p>
          <button
            type="button"
            aria-label={`Inspect ${folio.title} artwork`}
            title="Compare with the museum source painting"
            onPointerEnter={() => prewarmFolio(folio)}
            onFocus={() => prewarmFolio(folio)}
            onClick={(e) => {
              e.stopPropagation();
              e.currentTarget.focus({ preventScroll: true });
              open({ type: "folio", id: folio.id });
            }}
            className="contra-card-proof inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors"
          >
            <ProofGlyph className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Plate {folio.roman}</span>
          </button>
        </div>

        <div className="contra-card-body">
          <h3 className="contra-card-title font-display text-[clamp(2.15rem,3.3vw,3.15rem)] font-normal leading-[0.98] tracking-[-0.04em]">
            {service.cardTitle[0]}
            <br />
            {service.cardTitle[1]}
          </h3>

          {/* Smoothly revealed Contra-Labs details + actions */}
          <div className="contra-card-reveal">
            <p className="mt-3 max-w-[40ch] text-[14px] leading-[1.55] text-[#2b2a27] sm:mt-3.5 sm:text-[15px]">{service.cardBlurb}</p>
            <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#3c4d48] sm:mt-2.5 sm:text-[11px]">{priceMeta}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4 sm:mt-5">
              <button
                type="button"
                className="btn !h-10 !border-ink !bg-ink !px-5 !text-[14px] !text-cream hover:!bg-ink/85 sm:!h-11"
                onClick={(e) => {
                  e.stopPropagation();
                  open({ type: "project", service: service.name });
                }}
              >
                Start a project
              </button>
              <Link
                href={`/services/${service.slug}`}
                className="sweep text-[14px] font-medium text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
              >
                Learn more
              </Link>
            </div>
          </div>

          {/* Quiet idle indicator (fades out cleanly as veil rises) */}
          <span
            aria-hidden
            className={cn(
              "contra-card-hint pointer-events-none absolute bottom-6 right-6 grid h-10 w-10 place-items-center rounded-full border border-cream/40 text-[16px] text-cream sm:bottom-8 sm:right-8",
            )}
          >
            ↗
          </span>
        </div>
      </div>
    </article>
  );
}
