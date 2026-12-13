"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import { useState } from "react";
import { matrix, tiers, trackLabel, type Cell, type PlanKey, type PlanTrack } from "@/lib/content";
import { cn, inr } from "@/lib/utils";
import { useUI } from "@/components/chrome/ui-store";
import { Kinetic } from "@/components/ui/primitives";
import { ValueBar } from "@/components/ui/value-bar";

function MatrixCell({ value }: { value: Cell }) {
  if (value === true)
    return (
      <span className="inline-flex items-center gap-2">
        <span aria-hidden className="h-2 w-2 rounded-full bg-teal" />
        Included
      </span>
    );
  if (value === false) return <span className="text-fg-2">Not included</span>;
  return <span>{value}</span>;
}

export function Plans() {
  const { open } = useUI();
  const [track, setTrack] = useState<PlanTrack>("web");
  const service = track === "web" ? "Custom Web Engineering" : "Flutter Mobile Apps";

  return (
    <section id="plans" data-section="PLANS" className="relative">
      <div className="shell py-24 lg:py-32">
        <Tabs.Root value={track} onValueChange={(v) => setTrack(v as PlanTrack)}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="t-mono text-fg-2">Our plans</p>
              <Kinetic as="h2" text="Honest pricing. Considered scope." className="t-display t-lg mt-5 max-w-[12ch]" />
            </div>
            <div className="lg:col-span-5">
              <p className="lede max-w-[34ch]">One-time fees, GST inclusive. A 50% advance starts the build; the balance is due before handover.</p>
              <Tabs.List aria-label="Plan track" className="mt-6 inline-flex rounded-full border border-hair-2 p-1">
                {(["web", "app"] as const).map((t) => (
                  <Tabs.Trigger key={t} value={t} className={cn("relative h-11 rounded-full px-5 text-[14px] transition-colors", track === t ? "text-cream" : "text-fg-2 hover:text-fg")}>
                    {track === t ? <motion.span layoutId="plan-track" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
                    <span className="relative">{trackLabel[t]}</span>
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </div>
          </div>

          <Tabs.Content value={track} className="outline-none">
            <div className="mt-14 grid gap-[6px] lg:grid-cols-3">
              {tiers.map((tier, i) => {
                const featured = tier.id === "standard";
                return (
                  <motion.article
                    key={`${track}-${tier.id}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className={cn("relative flex flex-col rounded-[8px] p-7 sm:p-9", featured ? "theme-sage" : "bg-[#e9e3d7]")}
                  >
                    <header className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-[34px] leading-none tracking-[-0.035em]">{tier.name}</h3>
                        <p className="mt-2 text-[15px] text-fg-2">{tier.audience}</p>
                      </div>
                      {featured ? <span className="rounded-full bg-ink px-3 py-1.5 text-[12px] font-medium text-cream">Most chosen</span> : null}
                    </header>
                    <p className="mt-10 font-display text-[clamp(2.75rem,4.4vw,4rem)] leading-none tracking-[-0.05em] tabular-nums">{tier.price ? inr(tier.price) : "Custom quote"}</p>
                    <p className="mt-3 text-[14px] text-fg-2">{tier.price ? "One-time · GST inclusive" : "Scoped after a discovery call"}</p>

                    <ul className="mt-8 space-y-3 border-t border-hair pt-6">
                      {tier.features[track].map((feature) => (
                        <li key={feature} className="flex gap-3 text-[15px]">
                          <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-9">
                      <div className="mb-6">
                        <div className="mb-2 flex items-center justify-between text-[13px] text-fg-2">
                          <span>Where the value goes</span>
                          <button type="button" className="sweep text-fg" onClick={() => open({ type: "allocation", tier: tier.id, track })}>
                            See 100% breakdown
                          </button>
                        </div>
                        <ValueBar track={track} tier={tier.id} bare />
                      </div>
                      {tier.price ? (
                        <>
                          <button
                            type="button"
                            className={cn("btn w-full", featured && "btn-solid")}
                            onClick={() => open({ type: "checkout", mode: "full", planKey: `${track}-${tier.id}` as PlanKey })}
                          >
                            Choose {tier.name}
                          </button>
                          {tier.id === "premium" ? (
                            <button
                              type="button"
                              className="mt-2.5 w-full text-center text-[13px] text-fg-2 underline decoration-hair-2 underline-offset-4 transition-colors hover:text-fg"
                              onClick={() => open({ type: "project", service, tier: "Premium" })}
                            >
                              Or request a tailored quote
                            </button>
                          ) : null}
                        </>
                      ) : (
                        <button type="button" className="btn w-full" onClick={() => open({ type: "project", service, tier: "Premium" })}>
                          Request a quote
                        </button>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </Tabs.Content>
        </Tabs.Root>

        <div className="mt-[6px] flex flex-col items-start justify-between gap-4 rounded-[8px] bg-[#e9e3d7] p-7 sm:flex-row sm:items-center sm:p-9">
          <p className="max-w-[60ch] text-[15px] leading-relaxed text-fg-2">
            Prefer to start smaller? Reserve capacity with a custom advance and we apply it to your final plan.{" "}
            <button type="button" className="sweep text-fg" onClick={() => open({ type: "refund" })}>
              Read the refund policy
            </button>
          </p>
          <button type="button" className="btn shrink-0" onClick={() => open({ type: "checkout", mode: "advance" })}>
            Pay custom advance
          </button>
        </div>

        <div className="mt-16">
          <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] tracking-[-0.03em]">Compare {trackLabel[track].toLowerCase()} plans</h3>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-hair-2">
                  <th scope="col" className="py-4 pr-4 text-[13px] font-medium uppercase tracking-[0.06em] text-fg-2">
                    Included
                  </th>
                  {tiers.map((t) => (
                    <th key={t.id} scope="col" className="w-[24%] px-4 py-4 font-display text-[20px] font-normal tracking-[-0.02em]">
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix[track].map((row) => (
                  <tr key={row.feature} className="border-b border-hair">
                    <th scope="row" className="py-4 pr-4 font-normal">
                      {row.feature}
                    </th>
                    {row.values.map((value, n) => (
                      <td key={n} className={cn("px-4 py-4", n === 1 && "bg-sage/40")}>
                        <MatrixCell value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
