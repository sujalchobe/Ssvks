"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { prefersReduced } from "@/lib/motion";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ART } from "@/lib/seo";
import { Kinetic, Reveal } from "@/components/ui/primitives";

const PRINCIPLES = [
  { title: "Fast is a business decision.", detail: "Sub-second Core Web Vitals", body: "Under-1s loads and 90+ on Google PageSpeed Insights. 53% of mobile users abandon a page after 3 seconds. We engineer the wait out of the experience." },
  { title: "Less to run. Less to attack.", detail: "Zero CMS attack surface / ₹0 base hosting", body: "Static serverless delivery on Firebase Hosting CDN. 99.99% uptime, global DDoS protection, and no CMS plugins to maintain. Your base hosting bill: ₹0." },
  { title: "The founders build the thing.", detail: "Direct founder execution", body: "Swapnil Shinde and Rushikesh Gavhane engineer bespoke UI/UX flows, JSON-LD schema SEO, Razorpay/UPI gateways and Google OAuth. Never pre-made themes." },
];
type Mode = "cms" | "custom";
type Resource = [name: string, start: number, duration: number];
const MODEL: Record<Mode, { label: string; total: number; score: number; vectors: number; hosting: string; hostingNote: string; resources: Resource[]; exposed: string; verdict: string }> = {
  cms: {
    label: "Bloated CMS / WordPress template", total: 5400, score: 44, vectors: 19,
    hosting: "₹300–1,500", hostingNote: "per month / shared hosting",
    exposed: "PHP runtime · MySQL · wp-login · XML-RPC · 14 plugins",
    verdict: "2.4 seconds past the abandonment threshold.",
    resources: [["PHP / document", 0, 820], ["Theme CSS", 820, 640], ["Plugins ×14", 900, 2000], ["Page builder", 1500, 2100], ["Web fonts ×6", 1450, 1150], ["Hero images", 2000, 2700], ["Widgets / tags", 2900, 2500]],
  },
  custom: {
    label: "SS Code Hub / custom architecture", total: 620, score: 96, vectors: 2,
    hosting: "₹0", hostingNote: "base hosting / Firebase edge",
    exposed: "Static CDN edge · OAuth callback. No CMS runtime.",
    verdict: "Complete before the CMS returns its first byte.",
    resources: [["Edge HTML", 0, 42], ["Critical CSS", 42, 50], ["App bundle", 60, 250], ["Fonts ×2", 60, 180], ["Hero media", 120, 500], ["No plugins", 0, 0], ["No page builder", 0, 0]],
  },
};
const AXIS = 6000;

function PerformanceInstrument() {
  const [mode, setMode] = useState<Mode>("cms");
  const [run, setRun] = useState(0);
  const [armed, setArmed] = useState(false);
  const [done, setDone] = useState(false);
  const [scrubbing, setScrubbing] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const scrub = useRef<HTMLInputElement>(null);
  const bar = useRef<(HTMLSpanElement | null)[]>([]);
  const scan = useRef<HTMLSpanElement>(null);
  const elapsed = useRef(0);
  const time = useRef(0);
  const model = MODEL[mode];

  function paint(ms: number) {
    elapsed.current = ms;
    if (clock.current) clock.current.textContent = (Math.min(ms, model.total) / 1000).toFixed(2);
    if (scrub.current) scrub.current.value = String(ms);
    if (scan.current) scan.current.style.transform = `translateX(${ms / AXIS * 100}%)`;
    model.resources.forEach(([, start, duration], i) => {
      if (bar.current[i]) bar.current[i]!.style.transform = `scaleX(${Math.max(0, Math.min(duration, ms - start)) / AXIS})`;
    });
  }

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setArmed(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(box.current); return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!armed || scrubbing) return;
    if (prefersReduced()) { paint(model.total); setDone(true); return; }
    setDone(false); paint(0);
    let raf = 0; let last = 0;
    time.current = performance.now();
    const update = (now: number) => {
      const ms = Math.min(model.total, now - time.current);
      if (now - last > 30 || ms === model.total) { paint(ms); last = now; }
      if (ms < model.total) raf = requestAnimationFrame(update);
      else setDone(true);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
    // paint intentionally captures the selected model for this run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [armed, mode, run, scrubbing]);

  const select = (m: Mode) => { setArmed(true); setMode(m); setScrubbing(false); };

  return <div ref={box} className="overflow-hidden rounded-[14px] border border-hair bg-[#fbf8f1]">
    <div className="t-mono flex items-center justify-between border-b border-hair px-5 py-3 text-fg-2">
      <span><span className="text-fg">Test bench 001</span> / Performance</span><span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Simulation</span>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair px-5 py-4">
      <div role="group" aria-label="Architecture to simulate" className="inline-flex rounded-full border border-hair p-1">
        {(["cms", "custom"] as const).map((m) => <button key={m} type="button" aria-pressed={mode === m} onClick={() => select(m)}
          className={cn("relative h-10 rounded-full px-3 text-[13px] sm:px-4", mode === m ? "text-bg" : "text-fg-2 hover:text-fg")}>
          {mode === m ? <motion.span layoutId="sim-selection" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
          <span className="relative">{m === "cms" ? "CMS template" : "Custom code"}</span>
        </button>)}
      </div>
      <button type="button" className="t-mono flex h-10 items-center gap-2 text-fg-2 hover:text-fg" onClick={() => { setArmed(true); setScrubbing(false); setRun((n) => n + 1); }}>Run test <span aria-hidden>↻</span></button>
    </div>
    <div className="px-5 pb-6 pt-7 sm:px-7">
      <div className="flex items-end justify-between gap-5">
        <div><p className="t-mono text-fg-2">Simulated page load</p><p className="mt-2 max-w-[24ch] text-[13px] leading-relaxed text-fg-2">{model.label}</p></div>
        <p className="shrink-0 font-display text-[clamp(3.3rem,6.2vw,5.6rem)] leading-[0.9] tracking-[-0.065em] tabular-nums"><span ref={clock}>0.00</span><span className="ml-1 text-[0.38em] text-fg-2">s</span></p>
      </div>
      <div className="relative mt-9">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[100px] right-0 overflow-hidden sm:left-[125px]">
          {[0, 25, 50, 75, 100].map((x) => <span key={x} className={cn("absolute inset-y-0 w-px", x === 50 ? "bg-accent/60" : "bg-hair")} style={{ left: `${x}%` }} />)}
          <span ref={scan} className="absolute inset-0 origin-left will-change-transform"><span className="absolute inset-y-0 left-0 w-px bg-fg opacity-40" /></span>
        </div>
        <ul className="space-y-2.5">
          {model.resources.map(([name, start, duration], i) => <li key={`${mode}-${name}`} className="grid grid-cols-[100px_1fr] items-center sm:grid-cols-[125px_1fr]">
            <span className={cn("truncate pr-3 font-mono text-[10px]", !duration && "text-fg-2")}>{name}</span>
            <span className="relative block h-4 overflow-hidden">
              <span className="absolute inset-0" style={{ transform: `translateX(${start / AXIS * 100}%)` }}>
                <span ref={(el) => { bar.current[i] = el; }} className="absolute inset-x-0 inset-y-1 origin-left bg-fg will-change-transform" style={{ transform: "scaleX(0)" }} />
              </span>
              {!duration ? <span className="font-mono text-[9px] text-fg-2">Not required</span> : null}
            </span>
          </li>)}
        </ul>
        <div className="ml-[100px] mt-4 sm:ml-[125px]">
          <div className="t-mono flex justify-between border-t border-hair pt-2 text-fg-2"><span>0s</span><span>1.5</span><span className="text-signal-ink">3.0</span><span>4.5</span><span>6.0s</span></div>
          <input ref={scrub} type="range" defaultValue={0} min={0} max={AXIS} step={10} aria-label="Scrub simulated load timeline" className="instrument-range" onChange={(e) => { setScrubbing(true); const ms = Number(e.target.value); paint(ms); setDone(ms >= model.total); }} />
          <p className="t-mono -mt-1 text-fg-2">← Scrub the timeline →</p>
        </div>
      </div>
      <p className="mt-5 flex gap-2 text-[12px] leading-relaxed text-fg-2"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />At 3 seconds, 53% of mobile visitors leave.</p>
      <p className="mt-2 min-h-10 text-[13px] leading-relaxed" aria-live="polite">{done ? model.verdict : scrubbing ? "You’re controlling the clock. Drag back to inspect each request." : "Running a representative load sequence…"}</p>
    </div>
    <div className="grid grid-cols-3 border-t border-hair" role="group" aria-label="Simulated engineering benchmarks">
      <div className="min-w-0 p-4 sm:p-5"><p className="t-mono text-fg-2">Lighthouse</p><p className="mt-3 font-display text-[32px] tracking-[-0.05em] sm:text-[40px]">{model.score}<span className="text-[12px] text-fg-2">/100</span></p><div className="mt-2 h-1 bg-s2"><motion.span className="block h-full origin-left bg-fg" initial={false} animate={{ scaleX: model.score / 100 }} /></div></div>
      <div className="min-w-0 border-l border-hair p-4 sm:p-5"><p className="t-mono text-fg-2">Attack surface</p><p className="mt-3 font-display text-[32px] tracking-[-0.05em] sm:text-[40px]">{String(model.vectors).padStart(2, "0")}</p><div className="mt-2 flex flex-wrap gap-1" aria-hidden>{Array.from({ length: 19 }, (_, i) => <span key={i} className={cn("h-1.5 w-1.5 border border-hair-2", i < model.vectors && "bg-fg")} />)}</div></div>
      <div className="min-w-0 border-l border-hair p-4 sm:p-5"><p className="t-mono text-fg-2">Base hosting</p><p className="mt-3 whitespace-nowrap font-display text-[clamp(1.1rem,2.4vw,2rem)] leading-[1.8] tracking-[-0.05em]">{model.hosting}</p><p className="t-mono mt-1 text-[9px] text-fg-2">{model.hostingNote}</p></div>
    </div>
    <p className="border-t border-hair px-5 py-4 text-[11px] leading-relaxed text-fg-2">Illustrative model, not a live audit. CMS: typical plugin-heavy install, 3.5–7.0s+. Custom: our 0.3–0.8s target range. {model.exposed}</p>
  </div>;
}

export function Philosophy() {
  return (
    <section id="philosophy" data-section="PHILOSOPHY" className="relative overflow-hidden">
      <div className="shell py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="t-mono text-fg-2">Engineering philosophy</p>
            <Kinetic as="h2" text="Speed is the first thing people feel." className="t-display mt-6 text-[clamp(3rem,6.4vw,6.4rem)] !leading-[0.95] !tracking-[-0.045em]" />
            <p className="lede mt-8 max-w-[30ch]">Why custom code beats CMS templates—with a test bench you can play with.</p>
          </div>
          <figure className="lg:col-span-6">
            <div className="dissolve relative aspect-[1.22/1] overflow-hidden rounded-[4px]">
              <Image src={ART.musicians.src} alt={ART.musicians.alt} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-[12px] text-fg-2">{ART.musicians.credit}</figcaption>
          </figure>
        </div>

        <div className="mt-20 grid items-start gap-14 lg:mt-28 lg:grid-cols-12 lg:gap-0">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+32px)] lg:col-span-5 lg:pr-16">
            <ol className="border-t border-hair-2">
              {PRINCIPLES.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 70} className="grid grid-cols-[34px_1fr] gap-2 border-b border-hair-2 py-6">
                  <span className="pt-1 font-display text-[16px] text-fg-2">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[26px] leading-tight tracking-[-0.03em]">{p.title}</h3>
                    <p className="t-mono mt-2 text-fg-2">{p.detail}</p>
                    <p className="mt-3 text-[15px] leading-[1.7] text-fg-2">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <PerformanceInstrument />
          </div>
        </div>
      </div>
    </section>
  );
}
