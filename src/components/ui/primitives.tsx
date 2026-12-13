"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";

/* ───────── Exposed 12-column architectural rails ───────── */
export function Rails() {
  return null;
}

/* Retained for reference: the original exposed 12-column grid. */
function LegacyRails() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[var(--gutter)] right-[var(--gutter)] z-0 grid grid-cols-4 border-r border-hair opacity-[0.18] md:grid-cols-12">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} className={cn("border-l border-hair", i > 3 && "hidden md:block")} />
      ))}
    </div>
  );
}

/* ───────── Section header rail: index // code ……… meta ───────── */
export function SectionHead({ index, code, meta }: { index: string; code: string; meta?: string }) {
  return (
    <div className="t-mono flex items-center justify-between gap-4 border-b border-hair pb-3 text-fg-2">
      <span>
        <span className="text-fg">{index}</span> // {code}
      </span>
      {meta ? <span className="hidden text-right sm:block">{meta}</span> : null}
    </div>
  );
}

/* ───────── In-view hook (class toggled through React state — survives re-renders) ───────── */
function useShown<T extends HTMLElement>(immediate = false): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (immediate) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  return [ref, shown];
}

type TextTag = "h1" | "h2" | "h3" | "p" | "div";

/* ───────── Kinetic masked word reveal ───────── */
export function Kinetic({
  text,
  as = "h2",
  className,
  immediate = false,
  offset = 0,
}: {
  text: string;
  as?: TextTag;
  className?: string;
  immediate?: boolean;
  offset?: number;
}) {
  const [ref, shown] = useShown<HTMLDivElement>(immediate);
  const Comp = as as "div";
  const words = text.split(" ");
  return (
    <Comp ref={ref} data-kin className={cn(className, shown && "is-in")}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="kin-w">
            <span style={{ "--i": i + offset } as CSSProperties}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Comp>
  );
}

/* ───────── Block reveal ───────── */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article" | "p";
}) {
  const [ref, shown] = useShown<HTMLDivElement>();
  const Comp = as as "div";
  return (
    <Comp ref={ref} data-rv className={cn(className, shown && "is-in")} style={{ "--rv-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Comp>
  );
}

/* ───────── Magnetic pull ───────── */
export function Magnetic({ children, strength = 0.28, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  return (
    <motion.span
      ref={ref}
      className={cn("inline-flex", className)}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ───────── Geometric SS wordmark ───────── */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex shrink-0 items-center gap-2.5 whitespace-nowrap", className)}>
      <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden>
        <path d="M11 2H2v8h9v8H2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
        <path d="M24 2h-9v8h9v8h-9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
      </svg>
      <span className="font-display text-[18px] font-semibold uppercase leading-none tracking-[-0.02em]">Code Hub<span className="sr-only"> — SS Code Hub</span></span>
    </span>
  );
}

/* ───────── Form field ───────── */
export function Field({
  label,
  error,
  hint,
  children,
  htmlFor,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  htmlFor: string;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="field-label">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 text-[12px] leading-snug text-accent">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[12px] leading-snug text-fg-2">{hint}</p>
      ) : null}
    </div>
  );
}
