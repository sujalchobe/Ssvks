"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { disciplines, tiers, trackLabel, type Discipline, type PlanTrack, type TierId } from "@/lib/content";
import { getAllocation, VALUE_TINTS } from "@/lib/value-allocation";
import { cn } from "@/lib/utils";
import { useUI } from "@/components/chrome/ui-store";
import { Sheet } from "@/components/ui/sheet";

const TINT: Record<Discipline, string> = {
  ux: VALUE_TINTS[0],
  eng: VALUE_TINTS[1],
  backend: VALUE_TINTS[2],
  seo: VALUE_TINTS[3],
  qa: VALUE_TINTS[4],
};

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  id,
}: {
  label: string;
  options: [T, string][];
  value: T;
  onChange: (v: T) => void;
  id: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="grid rounded-full border border-hair-2 p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map(([v, text]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={cn("relative h-10 rounded-full px-2 text-[13px] transition-colors", value === v ? "text-bg" : "text-fg-2 hover:text-fg")}
        >
          {value === v ? <motion.span layoutId={id} className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
          <span className="relative">{text}</span>
        </button>
      ))}
    </div>
  );
}

export function AllocationDrawer() {
  const { drawer, close } = useUI();
  const active = drawer?.type === "allocation" ? drawer : null;
  const [tier, setTier] = useState<TierId>("standard");
  const [track, setTrack] = useState<PlanTrack>("web");
  const [focus, setFocus] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    setTier(active.tier);
    setTrack(active.track);
    setFocus(null);
  }, [active]);

  const { slices, groups } = getAllocation(track, tier);
  let cursor = 0;
  const bars = slices.map((s) => {
    const left = cursor;
    cursor += s.pct;
    return { ...s, left };
  });
  const lit = (s: { feature: string; d: Discipline }) => focus === null || focus === s.feature || focus === s.d;

  return (
    <Sheet open={Boolean(active)} onClose={close} code="Plans" title="Feature value allocation">
      <div className="space-y-7 p-6">
        <p className="t-body">Where the value of every plan goes—each feature weighted, each tier totalling exactly 100%.</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <Segmented<PlanTrack> label="Track" id="alloc-track" value={track} onChange={setTrack} options={[["web", "Web"], ["app", "App"]]} />
          <Segmented<TierId> label="Tier" id="alloc-tier" value={tier} onChange={setTier} options={tiers.map((t) => [t.id, t.name] as [TierId, string])} />
        </div>

        <div>
          <p className="flex justify-between text-[13px] text-fg-2">
            <span>
              {tiers.find((t) => t.id === tier)?.name} — {trackLabel[track]}
            </span>
            <span className="text-fg">Total 100%</span>
          </p>
          <div key={`${track}-${tier}`} className="relative mt-3 h-14 overflow-hidden rounded-[10px] border border-hair" role="img" aria-label="Stacked bar of value allocation by feature">
            {bars.map((b, i) => (
              <motion.span
                key={b.feature}
                className="absolute inset-y-0 left-0 w-full origin-left border-r border-[#fbf8f1]"
                style={{ background: TINT[b.d] }}
                initial={{ x: `${b.left}%`, scaleX: 0 }}
                animate={{ x: `${b.left}%`, scaleX: b.pct / 100, opacity: lit(b) ? 1 : 0.25 }}
                transition={{ scaleX: { duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.2 } }}
              />
            ))}
          </div>
        </div>

        <ul className="border-t border-hair" onPointerLeave={() => setFocus(null)}>
          {groups.map((g) => (
            <li key={g.id}>
              <button
                type="button"
                onPointerEnter={() => setFocus(g.id)}
                onFocus={() => setFocus(g.id)}
                onBlur={() => setFocus(null)}
                className={cn("flex w-full items-center justify-between gap-4 border-b border-hair py-3 text-left transition-colors", focus && focus !== g.id && "text-fg-2")}
              >
                <span className="flex items-center gap-3 text-[15px]">
                  <span aria-hidden className="h-3 w-3 rounded-full" style={{ background: TINT[g.id] }} />
                  {disciplines.find((d) => d.id === g.id)?.label}
                </span>
                <span className="font-display text-[18px] tabular-nums">{g.value ? `${g.value.toFixed(2)}%` : "—"}</span>
              </button>
            </li>
          ))}
        </ul>

        <div>
          <p className="t-mono border-b border-hair pb-2 text-fg-2">Feature breakdown</p>
          <ul onPointerLeave={() => setFocus(null)}>
            {slices.map((s) => (
              <li
                key={s.feature}
                onPointerEnter={() => setFocus(s.feature)}
                className={cn("grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-hair py-3 transition-colors", !lit(s) && "text-fg-2")}
              >
                <span className="text-[15px]">
                  {s.feature}
                  <span className="ml-2 text-[12px] text-fg-2">{disciplines.find((d) => d.id === s.d)?.label}</span>
                </span>
                <span className="tabular-nums">{s.pct.toFixed(2)}%</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-[13px] leading-relaxed text-fg-2">
          Percentages represent the internal value allocation of each feature within its package. Pricing amounts are intentionally excluded.
        </p>
      </div>
    </Sheet>
  );
}
