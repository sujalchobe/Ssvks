"use client";

import * as Accordion from "@radix-ui/react-accordion";
import * as Tabs from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { delivery, faqs, founders, roles, TALENT_NETWORK, whyWork } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useUI } from "@/components/chrome/ui-store";
import { Kinetic, Reveal } from "@/components/ui/primitives";

/* ───────── About: founders + quote panel with stacked spines ───────── */
const QUOTES = [
  {
    name: "Swapnil Shinde",
    role: "Founder, Lead Developer & CEO",
    photo: "/studio/swapnil.webp",
    quote:
      "We saw clients paying heavy fees for slow, template-based websites that dragged down conversion rates. We founded SS Code Hub on a simple idea: raw performance. Writing custom code means our sites load in milliseconds, hosting is free, and security is built-in.",
  },
  {
    name: "Rushikesh Gavhane",
    role: "Co-Founder & CFO",
    photo: null,
    quote:
      "By structuring our agency portfolio on serverless edge computing, we optimize cloud hosting costs down to zero. That allows us to redirect resources towards premium custom UI design and robust databases for our client projects.",
  },
];
const SPINE_STRIPS = [
  { c: "#2b2a27", top: "0%" },
  { c: "#6e6366", top: "6%" },
  { c: "#bfae99", top: "3%" },
  { c: "#66673f", top: "9%" },
];

export function Founders() {
  const [who, setWho] = useState(0);
  const q = QUOTES[who];
  return (
    <section id="studio" data-section="ABOUT" className="relative">
      <div className="shell grid items-center gap-14 py-24 lg:grid-cols-12 lg:gap-16 lg:py-32">
        <div className="lg:col-span-5">
          <p className="t-mono text-fg-2">About the studio</p>
          <Kinetic as="h2" text="Built by its founders. Run like a craft studio." className="t-display t-lg mt-5" />
          <p className="t-body mt-6">
            SS Code Hub is a founder-led engineering studio in Chhatrapati Sambhajinagar. The people who scope your project are the people who write its
            code—no hand-offs, no templates.
          </p>
          <ul className="mt-10 border-t border-hair">
            {founders.map((f) => (
              <li key={f.id} className="border-b border-hair py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-display text-[26px] leading-tight tracking-[-0.03em]">{f.name}</p>
                  <a href={f.link} target="_blank" rel="noreferrer" className="sweep shrink-0 text-[14px]">
                    LinkedIn ↗
                  </a>
                </div>
                <p className="mt-1 text-[14px] text-fg-2">{f.role}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-fg-2">{f.bio}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="flex min-h-[520px]">
            <div aria-hidden className="hidden sm:flex">
              {SPINE_STRIPS.map((s) => (
                <span key={s.c} className="block w-6 rounded-t-[3px]" style={{ background: s.c, marginTop: s.top }} />
              ))}
            </div>
            <figure className="theme-sage relative flex flex-1 flex-col justify-between rounded-[6px] p-7 sm:rounded-l-none sm:p-12">
              <div role="tablist" aria-label="Founder quotes" className="flex gap-2">
                {QUOTES.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={who === i}
                    onClick={() => setWho(i)}
                    className={cn("h-9 rounded-full border px-4 text-[13px] transition-colors", who === i ? "border-ink bg-ink text-cream" : "border-hair-2 hover:border-ink")}
                  >
                    {item.name.split(" ")[0]}
                  </button>
                ))}
              </div>
              <motion.blockquote
                key={q.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative mt-10 font-display text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.22] tracking-[-0.02em]"
              >
                <span aria-hidden className="absolute -left-6 -top-2 text-[40px] leading-none text-fg-2 sm:-left-8">
                  “
                </span>
                {q.quote}
              </motion.blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full bg-[#9fbdb3] font-display text-[20px]">
                  {q.photo ? <Image src={q.photo} alt={`Portrait of ${q.name}`} fill sizes="56px" className="object-cover object-[50%_25%]" /> : "RG"}
                </span>
                <span>
                  <span className="block font-display text-[19px] tracking-[-0.02em]">{q.name}</span>
                  <span className="block text-[14px] text-fg-2">{q.role}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Process: a bookshelf — pull a spine to open the step ───────── */
const SPINE = [
  { bg: "#2b2a27", fg: "#f4ecdc" },
  { bg: "#6e6366", fg: "#f4ecdc" },
  { bg: "#bfae99", fg: "#2b2a27" },
  { bg: "#66673f", fg: "#f4ecdc" },
  { bg: "#2e5f63", fg: "#f4ecdc" },
];

export function Process() {
  const [active, setActive] = useState(0);
  return (
    <section id="process" data-section="PROCESS" className="theme-paper relative !bg-[#ebe5d9]">
      <div className="shell py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="t-mono text-fg-2">How we work</p>
            <Kinetic as="h2" text="From first call to live in 5–10 days." className="t-display t-lg mt-5 max-w-[13ch]" />
          </div>
          <p className="lede max-w-[32ch] lg:col-span-5">Five steps on one shelf. Pull a volume to see what happens at each stage.</p>
        </div>

        <div className="mt-14 flex flex-col gap-[4px] lg:h-[470px] lg:flex-row">
          {delivery.map((d, i) => {
            const on = i === active;
            const c = SPINE[i];
            return (
              <div
                key={d.code}
                className={cn(
                  "relative flex flex-col overflow-hidden rounded-[6px] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:flex-row lg:basis-[84px]",
                  on ? "lg:grow" : "lg:grow-0",
                )}
                style={{ background: c.bg, color: c.fg }}
              >
                <button
                  type="button"
                  id={`spine-${d.code}`}
                  aria-expanded={on}
                  aria-controls={`step-${d.code}`}
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setActive(i);
                  }}
                  className="flex w-full shrink-0 items-center justify-between gap-4 px-5 py-5 text-left lg:h-full lg:w-[84px] lg:flex-col lg:px-0 lg:py-7"
                >
                  <span className="font-display text-[22px] tabular-nums">{d.code}</span>
                  <span className="spine-label-lg text-[15px] font-medium tracking-[0.01em]">{d.title}</span>
                  <span aria-hidden className={cn("text-[18px] transition-transform duration-500 lg:hidden", on && "rotate-45")}>
                    +
                  </span>
                </button>
                <div
                  id={`step-${d.code}`}
                  role="region"
                  aria-labelledby={`spine-${d.code}`}
                  hidden={!on}
                  className="min-w-0 flex-1 px-5 pb-7 lg:flex lg:flex-col lg:justify-end lg:px-10 lg:pb-10 lg:pt-10"
                >
                  <motion.div key={`${d.code}-${on}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
                    <p className="text-[13px] font-medium uppercase tracking-[0.06em] opacity-80">{d.window}</p>
                    <h3 className="mt-3 font-display text-[clamp(2rem,3.4vw,3.25rem)] leading-[1] tracking-[-0.04em]">{d.title}</h3>
                    <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.7] opacity-90">{d.body}</p>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-[13px] text-fg-2">Day windows shown for a typical 10-day build. Simpler scopes ship in five.</p>
      </div>
    </section>
  );
}

/* ───────── Careers & talent network ───────── */
export function Careers() {
  const { open } = useUI();
  return (
    <section id="careers" data-section="CAREERS" className="theme-sage relative">
      <div className="shell py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="t-mono text-fg-2">Careers &amp; talent network</p>
            <Kinetic as="h2" text="Grow with the studio." className="t-display t-lg mt-5" />
          </div>
          <p className="lede max-w-[34ch] lg:col-span-5">Work on production code for real clients from week one—remote, hybrid or project-based.</p>
        </div>

        <Tabs.Root defaultValue="development" className="mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Tabs.List aria-label="Career tracks" className="inline-flex self-start rounded-full border border-hair-2 p-1">
              {[
                ["development", "Development"],
                ["design", "Design & Growth"],
              ].map(([value, label]) => (
                <Tabs.Trigger
                  key={value}
                  value={value}
                  className="h-10 rounded-full px-5 text-[14px] text-fg-2 transition-colors hover:text-fg data-[state=active]:bg-ink data-[state=active]:text-cream"
                >
                  {label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            <Link href="/intern" className="sweep self-start text-[15px] sm:self-auto">
              Intern login →
            </Link>
          </div>

          {(["development", "design"] as const).map((track) => (
            <Tabs.Content key={track} value={track} className="mt-8 outline-none">
              <Accordion.Root type="single" collapsible className="border-t border-hair-2">
                {roles
                  .filter((r) => r.track === track)
                  .map((role) => (
                    <Accordion.Item key={role.id} value={role.id} className="border-b border-hair-2">
                      <Accordion.Header>
                        <Accordion.Trigger className="group grid w-full grid-cols-12 items-baseline gap-y-2 py-7 text-left">
                          <span className="col-span-12 text-[13px] font-medium uppercase tracking-[0.06em] text-fg-2 lg:col-span-2">{role.type}</span>
                          <span className="col-span-11 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.05] tracking-[-0.035em] lg:col-span-6">{role.title}</span>
                          <span className="col-span-11 text-[15px] text-fg-2 lg:col-span-3">{role.terms}</span>
                          <span
                            aria-hidden
                            className="col-span-1 col-start-12 row-start-2 grid h-10 w-10 place-items-center justify-self-end rounded-full border border-hair-2 text-[18px] transition-transform duration-300 group-data-[state=open]:rotate-45 lg:row-start-1"
                          >
                            +
                          </span>
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="acc-content">
                        <div className="grid gap-8 pb-9 lg:grid-cols-12 lg:gap-0">
                          <div className="lg:col-span-5 lg:col-start-3 lg:pr-10">
                            <p className="text-[16px] leading-[1.7] text-fg-2">{role.body}</p>
                            <button type="button" className="btn btn-solid mt-6" onClick={() => open({ type: "apply", roleId: role.id })}>
                              {role.cta}
                            </button>
                          </div>
                          <div className="lg:col-span-5">
                            <p className="t-mono text-fg-2">Requirements</p>
                            <ul className="mt-3 border-t border-hair">
                              {role.requirements.map((req) => (
                                <li key={req} className="flex gap-3 border-b border-hair py-3 text-[15px]">
                                  <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </Accordion.Content>
                    </Accordion.Item>
                  ))}
              </Accordion.Root>
            </Tabs.Content>
          ))}
        </Tabs.Root>

        <div className="mt-10 flex flex-col gap-5 rounded-[8px] bg-[#f1ece2]/70 p-7 sm:flex-row sm:items-center sm:justify-between lg:p-9">
          <div>
            <p className="font-display text-[24px] tracking-[-0.025em]">Talent network</p>
            <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-fg-2">
              Don’t see a track that fits? Share your profile and we’ll reach out about future career, freelance or internship opportunities.
            </p>
          </div>
          <button type="button" className="btn shrink-0" onClick={() => open({ type: "apply", roleId: TALENT_NETWORK.id })}>
            Fill application form
          </button>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyWork.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 70} className="border-t border-hair-2 pt-5">
              <h3 className="font-display text-[22px] tracking-[-0.025em]">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-2">{w.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function Faq() {
  return (
    <section id="faq" data-section="FAQ" className="relative">
      <div className="shell grid gap-10 py-24 lg:grid-cols-12 lg:gap-0 lg:py-32">
        <div className="lg:col-span-4 lg:pr-10">
          <p className="t-mono text-fg-2">FAQ</p>
          <Kinetic as="h2" text="Questions, answered." className="t-display t-lg mt-5" />
        </div>
        <Accordion.Root type="single" collapsible defaultValue="faq-0" className="border-t border-hair-2 lg:col-span-8">
          {faqs.map((item, i) => (
            <Accordion.Item key={item.q} value={`faq-${i}`} className="border-b border-hair-2">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="font-display text-[clamp(1.25rem,1.9vw,1.6rem)] leading-snug tracking-[-0.02em]">{item.q}</span>
                  <span
                    aria-hidden
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-hair-2 text-[18px] transition-transform duration-300 group-data-[state=open]:rotate-45"
                  >
                    +
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="acc-content">
                <p className="max-w-[62ch] pb-7 pr-14 text-[16px] leading-[1.7] text-fg-2">{item.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
