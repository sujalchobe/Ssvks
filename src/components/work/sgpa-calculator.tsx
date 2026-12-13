"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { useState } from "react";
import { cn } from "@/lib/utils";

/* Official DBATU CBCS grade points; 0-credit audit courses are excluded from both totals. */
const GRADES: [string, number][] = [
  ["EX", 10],
  ["AA", 9],
  ["AB", 8.5],
  ["BB", 8],
  ["BC", 7.5],
  ["CC", 7],
  ["CD", 6.5],
  ["DD", 6],
  ["DE", 5.5],
  ["EE", 5],
];
const POINTS = Object.fromEntries(GRADES) as Record<string, number>;
type Row = { credits: number; grade: string };
const START: Row[] = [
  { credits: 4, grade: "AA" },
  { credits: 4, grade: "BB" },
  { credits: 3, grade: "AB" },
  { credits: 3, grade: "BC" },
  { credits: 0, grade: "-" },
];

export function SgpaCalculator() {
  const [tab, setTab] = useState("direct");
  const [value, setValue] = useState("8.25");
  const [rows, setRows] = useState<Row[]>(START);

  const parsed = Number(value);
  const validDirect = value.trim() !== "" && Number.isFinite(parsed) && parsed >= 0 && parsed <= 10;
  const credits = rows.reduce((n, r) => n + r.credits, 0);
  const weighted = rows.reduce((n, r) => n + r.credits * (POINTS[r.grade] ?? 0), 0);
  const sgpa = credits > 0 ? weighted / credits : null;
  const audits = rows.filter((r) => r.credits === 0).length;
  const source = tab === "direct" ? (validDirect ? parsed : null) : sgpa;
  const pct = source === null ? null : Math.max(0, (source - 0.75) * 10);

  const update = (i: number, patch: Partial<Row>) =>
    setRows((list) =>
      list.map((r, n) => {
        if (n !== i) return r;
        const next = { ...r, ...patch };
        if (next.credits === 0) next.grade = "-";
        else if (next.grade === "-") next.grade = "EX";
        return next;
      }),
    );

  return (
    <section aria-label="Live SGPA to percentage calculator" className="overflow-hidden rounded-[14px] border border-hair bg-[#fbf8f1]" data-native-cursor>
      <header className="flex items-center justify-between gap-4 border-b border-hair px-5 py-4">
        <div>
          <p className="t-mono text-fg-2">Try it live</p>
          <p className="mt-1 font-display text-[22px] tracking-[-0.02em]">DBATU grade calculator</p>
        </div>
        <span className="flex items-center gap-2 text-[13px] text-fg-2">
          <span className="beacon" aria-hidden /> Working
        </span>
      </header>

      <Tabs.Root value={tab} onValueChange={setTab}>
        <Tabs.List aria-label="Calculator mode" className="m-4 grid grid-cols-2 rounded-full border border-hair p-1">
          {[
            ["direct", "SGPA / CGPA → %"],
            ["subjects", "Subjects → SGPA → %"],
          ].map(([v, label]) => (
            <Tabs.Trigger
              key={v}
              value={v}
              className="h-10 rounded-full px-3 text-[13px] text-fg-2 transition-colors data-[state=active]:bg-ink data-[state=active]:text-cream"
            >
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value="direct" className="px-5 pb-5 outline-none">
          <label htmlFor="sgpa-direct" className="field-label">
            Your SGPA or CGPA (0–10)
          </label>
          <input
            id="sgpa-direct"
            inputMode="decimal"
            className="field font-display text-[20px] tabular-nums"
            value={value}
            aria-invalid={!validDirect}
            onChange={(e) => setValue(e.target.value.replace(/[^\d.]/g, "").slice(0, 5))}
          />
          {!validDirect ? <p className="mt-2 text-[13px] text-fg-2">Enter a value between 0 and 10.</p> : null}
        </Tabs.Content>

        <Tabs.Content value="subjects" className="px-5 pb-5 outline-none">
          <div className="t-mono grid grid-cols-[28px_1fr_1fr_44px] gap-2 pb-2 text-fg-2">
            <span>#</span>
            <span>Credits</span>
            <span>Grade</span>
            <span />
          </div>
          <ul className="space-y-2">
            {rows.map((row, i) => (
              <li key={i} className="grid grid-cols-[28px_1fr_1fr_44px] items-center gap-2">
                <span className="text-[13px] tabular-nums text-fg-2">{String(i + 1).padStart(2, "0")}</span>
                <select aria-label={`Subject ${i + 1} credits`} className="field !h-11" value={row.credits} onChange={(e) => update(i, { credits: Number(e.target.value) })}>
                  {[0, 1, 2, 3, 4, 5, 6].map((c) => (
                    <option key={c} value={c}>
                      {c === 0 ? "0 — audit" : c}
                    </option>
                  ))}
                </select>
                <select
                  aria-label={`Subject ${i + 1} grade`}
                  className="field !h-11 disabled:opacity-50"
                  value={row.grade}
                  disabled={row.credits === 0}
                  onChange={(e) => update(i, { grade: e.target.value })}
                >
                  {row.credits === 0 ? <option value="-">– (excluded)</option> : null}
                  {GRADES.map(([g, p]) => (
                    <option key={g} value={g}>
                      {g} = {p}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  aria-label={`Remove subject ${i + 1}`}
                  disabled={rows.length <= 1}
                  onClick={() => setRows((list) => list.filter((_, n) => n !== i))}
                  className="grid h-11 w-11 place-items-center rounded-full border border-hair text-[18px] leading-none transition-colors hover:bg-ink hover:text-cream disabled:opacity-30"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="btn mt-3 !h-10 !text-[14px]" disabled={rows.length >= 10} onClick={() => setRows((list) => [...list, { credits: 3, grade: "AA" }])}>
            + Add subject
          </button>
        </Tabs.Content>
      </Tabs.Root>

      <footer className={cn("grid gap-4 border-t border-hair bg-sage/60 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-end")}>
        <div className="text-[13px] leading-relaxed text-fg-2" aria-live="polite">
          {tab === "subjects" ? (
            <p>
              SGPA = Σ(C × G) ÷ ΣC = {weighted.toFixed(1)} ÷ {credits} = <span className="text-fg">{sgpa === null ? "—" : sgpa.toFixed(2)}</span>
              {audits ? ` · ${audits} audit course${audits > 1 ? "s" : ""} excluded` : ""}
            </p>
          ) : null}
          <p>Percentage = ({source === null ? "CGPA" : source.toFixed(2)} − 0.75) × 10</p>
        </div>
        <p className="font-display text-[clamp(2.6rem,6vw,3.6rem)] leading-none tracking-[-0.045em] tabular-nums">
          {pct === null ? "—" : pct.toFixed(2)}
          <span className="ml-1 text-[0.45em] text-fg-2">%</span>
        </p>
      </footer>
    </section>
  );
}
