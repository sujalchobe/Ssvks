"use client";

import Image from "next/image";
import { ART } from "@/lib/seo";
import { Kinetic, Reveal } from "@/components/ui/primitives";

const STACK = ["React", "Next.js", "Flutter", "Firebase", "Cloud Firestore", "Python", "Google Gemini", "OpenAI GPT", "Claude", "Razorpay & UPI", "Google OAuth", "JSON-LD SEO"];
const STATS: [string, string][] = [
  ["0.4s", "Average page load time"],
  ["₹0", "Base hosting on Firebase edge"],
  ["100%", "Core Web Vitals score"],
  ["10k+", "Concurrent user capacity"],
];

export function Stats() {
  return (
    <section data-section="STATS" className="theme-teal relative overflow-hidden" aria-labelledby="stats-title">
      <div className="shell grid items-center gap-14 pt-24 lg:grid-cols-12 lg:gap-10 lg:pt-32">
        <div className="lg:col-span-6">
          <p className="t-mono text-fg-2">The craft</p>
          <Kinetic as="h2" text="Engineering the detail most studios skip: speed." className="t-display t-lg mt-5" />
          <p className="lede mt-7 max-w-[34ch] text-fg-2">
            Custom code, serverless edge hosting and obsessive performance tuning—so what we build feels instant on an everyday phone.
          </p>
          <ul className="mt-9 flex flex-wrap gap-2" aria-label="Technology we work with">
            {STACK.map((s) => (
              <li key={s} className="rounded-full border border-hair-2 px-4 py-2 text-[14px] text-fg">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <figure className="lg:col-span-5 lg:col-start-8">
          <div className="arch halftone relative mx-auto aspect-[0.8/1] w-full max-w-[440px] overflow-hidden bg-teal-deep">
            <Image src={ART.prince.src} alt={ART.prince.alt} fill sizes="(min-width: 1024px) 34vw, 86vw" className="object-cover object-[50%_30%]" />
          </div>
          <figcaption className="mx-auto mt-3 max-w-[440px] text-[12px] text-fg-2">{ART.prince.credit}</figcaption>
        </figure>
      </div>
      <h2 id="stats-title" className="sr-only">
        Engineering benchmarks
      </h2>
      <dl className="shell mt-16 grid grid-cols-2 gap-[6px] pb-24 lg:grid-cols-4 lg:pb-32">
        {STATS.map(([value, label], i) => (
          <Reveal key={label} delay={i * 80} className="rounded-[6px] bg-cream p-6 text-ink sm:p-8">
            <dt className="sr-only">{label}</dt>
            <dd className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-none tracking-[-0.045em] tabular-nums">{value}</dd>
            <dd className="mt-4 text-[15px] leading-snug text-[#4b473f] sm:text-[17px]">{label}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
