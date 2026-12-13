"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; square: boolean };

// cream · sage · teal · ink — weighted toward the paper tones already in the painting
const PALETTE = ["244,236,220", "244,236,220", "244,236,220", "200,216,209", "200,216,209", "46,95,99", "43,42,39"];

/**
 * “Digital dust”: dots and squares stream out of the painted laptop and drift across the page.
 * The cursor pushes them aside. Paused off-screen and in background tabs; static in reduced motion.
 */
export function DigitalDust({ emitter, className }: { emitter: () => DOMRect | null; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const max = window.innerWidth < 768 ? 80 : 170;
    const pointer = { x: -1e4, y: -1e4 };
    const particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    let last = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      width = r.width;
      height = r.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (seed: boolean) => {
      const e = emitter();
      if (!e) return;
      const c = canvas.getBoundingClientRect();
      const p: Particle = {
        x: e.left - c.left + Math.random() * e.width,
        y: e.top - c.top + Math.random() * e.height,
        vx: -(16 + Math.random() * 44),
        vy: (Math.random() - 0.5) * 12,
        life: 0,
        max: 3.5 + Math.random() * 5.5,
        size: 1.6 + Math.random() * 4.4,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        square: Math.random() < 0.72,
      };
      if (seed) {
        const t = Math.random() * p.max * 0.9;
        p.x += p.vx * t;
        p.y += p.vy * t;
        p.life = t;
      }
      particles.push(p);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);
      if (!reduce) while (particles.length < max) spawn(false);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (!reduce) {
          p.life += dt;
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14400) {
            const d = Math.sqrt(d2) || 1;
            const force = (1 - d / 120) * 260;
            p.vx += (dx / d) * force * dt;
            p.vy += (dy / d) * force * dt;
          }
          p.vx *= 0.996;
          p.vy *= 0.985;
          p.x += p.vx * dt;
          p.y += p.vy * dt + Math.sin(p.life * 1.4 + i) * 0.06;
          if (p.life > p.max || p.x < -24 || p.y < -24 || p.y > height + 24) {
            particles.splice(i, 1);
            continue;
          }
        }
        const alpha = Math.min(1, p.life / 0.5) * Math.max(0, 1 - p.life / p.max) * 0.95;
        ctx.fillStyle = `rgba(${p.color},${alpha.toFixed(3)})`;
        if (p.square) ctx.fillRect(p.x, p.y, p.size, p.size);
        else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (running) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    for (let i = 0; i < max; i++) spawn(true);
    if (reduce) frame(performance.now());

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting && !document.hidden ? start() : stop()));
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) frame(performance.now());
    });
    ro.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [emitter]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
