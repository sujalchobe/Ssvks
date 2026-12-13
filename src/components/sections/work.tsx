"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { labs } from "@/lib/content";
import { ScrollTrigger } from "@/lib/motion";
import { NOTES, projectMedia, projectOrder, SHORT_TITLES, TONES } from "@/lib/project-media";
import { workPath } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Kinetic } from "@/components/ui/primitives";

type Filter = "all" | "web" | "tools";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "web", label: "Websites" },
  { id: "tools", label: "Products & AI" },
];
const WEB = ["lab-04", "lab-06", "lab-03"];

export function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => window.clearTimeout(t);
  }, [filter]);

  const list = projectOrder
    .map((id) => labs.find((l) => l.id === id)!)
    .filter((lab) => filter === "all" || (filter === "web" ? WEB.includes(lab.id) : !WEB.includes(lab.id)));

  return (
    <section id="work" data-section="SHOWCASE LAB" className="theme-paper relative !bg-[#ebe5d9]">
      <div className="shell py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="t-mono text-fg-2">Showcase Lab</p>
            <Kinetic as="h2" text="Six products, out in the world." className="t-display t-lg mt-5 max-w-[12ch]" />
          </div>
          <div className="lg:col-span-5">
            <p className="lede max-w-[32ch]">Not concepts in a slide deck—websites, platforms and tools people use every day.</p>
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter work">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn("h-10 rounded-full border px-4 text-[14px] transition-colors", filter === f.id ? "border-ink bg-ink text-cream" : "border-hair-2 hover:border-ink")}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-14 grid gap-[6px] md:grid-cols-12">
          {list.map((lab, i) => {
            const tone = TONES[lab.id];
            const media = projectMedia[lab.id];
            const last = list.length % 2 === 1 && i === list.length - 1;
            const span = last ? "md:col-span-12" : i % 4 === 0 || i % 4 === 3 ? "md:col-span-7" : "md:col-span-5";
            return (
              <li key={lab.id} className={span}>
                <Link
                  href={workPath(lab.id)}
                  data-cursor="View case study"
                  className="work-card group halftone relative block h-[420px] overflow-hidden rounded-[6px] sm:h-[500px] lg:h-[560px]"
                  style={{ background: tone.bg }}
                >
                  <span className={cn("t-mono absolute left-6 top-6 z-[3] sm:left-8 sm:top-8", tone.light ? "text-cream" : "text-ink")}>{media.category}</span>
                  {lab.award ? (
                    <span className="absolute right-6 top-5 z-[3] rounded-full bg-cream px-3 py-1.5 text-[12px] font-medium text-ink sm:right-8 sm:top-7">3rd Prize · IGNITE EXPO 2K26</span>
                  ) : null}
                  <span
                    className={cn(
                      "work-browser absolute left-[7%] right-[7%] top-[18%] z-[1] overflow-hidden rounded-[8px] bg-[#fbf8f1] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2",
                      last ? "lg:left-[22%] lg:right-[22%]" : "sm:left-[10%] sm:right-[10%]",
                    )}
                  >
                    <span className="flex h-6 items-center gap-1 border-b border-black/10 px-3" aria-hidden>
                      <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
                      <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
                      <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
                      <span className="ml-3 truncate text-[10px] text-[#5d5a52]">{media.address}</span>
                    </span>
                    <span className="relative block aspect-[16/10]">
                      <Image src={media.image} alt={`${lab.title} — screenshot of the live product`} fill sizes="(min-width: 768px) 55vw, 90vw" className="object-cover object-top" />
                    </span>
                  </span>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 z-[2] h-[48%]" style={{ background: `linear-gradient(180deg, transparent 0%, ${tone.bg} 58%)` }} />
                  <span className="absolute bottom-6 left-6 right-6 z-[3] flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
                    <span>
                      <span className={cn("block font-display text-[clamp(1.9rem,3vw,2.8rem)] leading-none tracking-[-0.04em]", tone.light ? "text-cream" : "text-ink")}>
                        {SHORT_TITLES[lab.id] ?? lab.title}
                      </span>
                      <span className={cn("mt-2 block max-w-[40ch] text-[14px] leading-relaxed", tone.light ? "text-cream" : "text-ink")}>{NOTES[lab.id]}</span>
                    </span>
                    <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream text-[18px] text-ink transition-transform duration-500 group-hover:rotate-45">
                      ↗
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
