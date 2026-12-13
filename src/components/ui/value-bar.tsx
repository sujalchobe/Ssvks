"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { PlanTrack, TierId } from "@/lib/content";
import { getAllocation } from "@/lib/value-allocation";
import { cn } from "@/lib/utils";

export function ValueBar({ track, tier, compact = false, bare = false }: { track: PlanTrack; tier: TierId; compact?: boolean; bare?: boolean }) {
  const [focus, setFocus] = useState<string | null>(null);
  const { groups } = getAllocation(track, tier);
  let left = 0;
  return <div>
    <div className="relative flex h-3 overflow-hidden rounded-full" aria-label="100% feature value allocation" role="img">
      {groups.map((g) => {
        const x = left; left += g.value;
        return <motion.span key={g.id} className="absolute inset-y-0 left-0 origin-left border-r border-bg"
          style={{ width: "100%", background: g.color }} initial={false}
          animate={{ x: `${x}%`, scaleX: g.value / 100, opacity: focus && focus !== g.id ? 0.3 : 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 28 }} />;
      })}
    </div>
    {bare ? null : <ul className={cn("mt-3 grid gap-x-3", compact ? "grid-cols-2 gap-y-2 sm:grid-cols-3" : "grid-cols-1")} onPointerLeave={() => setFocus(null)}>
      {groups.map((g) => <li key={g.id}>
        <button type="button" className="flex min-h-8 w-full items-center gap-2 text-left font-mono text-[9px] leading-tight" onPointerEnter={() => setFocus(g.id)} onPointerLeave={() => setFocus(null)} onFocus={() => setFocus(g.id)} onBlur={() => setFocus(null)} onClick={() => setFocus((old) => old === g.id ? null : g.id)} aria-pressed={focus === g.id}>
          <span className="h-2 w-2 shrink-0 border border-hair" style={{ background: g.color }} aria-hidden />
          <span className="text-fg-2">{g.label}</span><span className="ml-auto tabular-nums text-fg">{g.value.toFixed(g.value % 1 ? 1 : 0)}%</span>
        </button>
      </li>)}
    </ul>}
  </div>;
}
