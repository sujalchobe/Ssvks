"use client";

import { useEffect, useRef, useState } from "react";
import { useUI } from "./ui-store";

/** A soft label pill that follows the pointer over [data-cursor] elements. The system cursor stays untouched. */
export function Reticle() {
  const pill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = pill.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -200;
    let y = -200;
    let tx = -200;
    let ty = -200;
    let on = false;
    let raf = 0;

    const loop = () => {
      const k = reduce ? 1 : 0.2;
      x += (tx - x) * k;
      y += (ty - y) * k;
      el.style.transform = `translate3d(${x + 16}px, ${y + 18}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      const label = target?.getAttribute("data-cursor") ?? "";
      if (label) {
        if (el.textContent !== label) el.textContent = label;
        if (!on) {
          on = true;
          x = tx;
          y = ty;
          el.dataset.on = "true";
        }
      } else if (on) {
        on = false;
        el.dataset.on = "false";
      }
    };
    const leave = () => {
      on = false;
      el.dataset.on = "false";
    };

    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={pill} className="cursor-pill" data-on="false" aria-hidden />;
}

type Telemetry = { fps: number; nodes: number; w: number; h: number; y: number; pct: number };

/** Press X: a blueprint overlay with live FPS / DOM telemetry. */
export function XrayHud() {
  const { xray, toggleXray } = useUI();
  const [t, setT] = useState<Telemetry | null>(null);

  useEffect(() => {
    if (!xray) return;
    let frames = 0;
    let last = performance.now();
    let raf = 0;
    const sample = (now: number) => {
      frames += 1;
      if (now - last >= 500) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setT({
          fps: Math.round((frames * 1000) / (now - last)),
          nodes: document.getElementsByTagName("*").length,
          w: window.innerWidth,
          h: window.innerHeight,
          y: Math.round(window.scrollY),
          pct: max > 0 ? Math.round((window.scrollY / max) * 100) : 0,
        });
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(sample);
    };
    raf = requestAnimationFrame(sample);
    return () => cancelAnimationFrame(raf);
  }, [xray]);

  if (!xray) return null;
  const rows: [string, string][] = t
    ? [
        ["FPS", String(t.fps)],
        ["DOM nodes", t.nodes.toLocaleString("en-IN")],
        ["Viewport", `${t.w} × ${t.h}`],
        ["Scroll", `${t.y}px · ${t.pct}%`],
      ]
    : [["Status", "Sampling…"]];

  return (
    <aside role="status" aria-label="Blueprint telemetry" className="theme-paper fixed bottom-4 left-4 z-[70] w-[230px] rounded-[12px] border border-hair-2 p-3 text-[12px] shadow-lg">
      <div className="flex items-center justify-between">
        <span className="t-mono text-signal-ink">Blueprint · live</span>
        <button type="button" onClick={toggleXray} className="text-fg-2 hover:text-fg" aria-label="Exit blueprint mode">
          Close
        </button>
      </div>
      <dl className="mt-2 tabular-nums">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 py-[2px]">
            <dt className="text-fg-2">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
