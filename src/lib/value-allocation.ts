import { allocation, disciplines, type PlanTrack, type TierId } from "./content";

export const VALUE_TINTS = ["#2e5f63", "#66673f", "#bfae99", "#8fb3a8", "#6e6366"];

/** Balance the final rounding basis point so every published tier sums to exactly 100%. */
export function getAllocation(track: PlanTrack, tier: TierId) {
  const raw = allocation[track][tier];
  const slices = raw.map((s) => ({ ...s }));
  const beforeLast = slices.slice(0, -1).reduce((n, s) => n + s.pct, 0);
  slices[slices.length - 1].pct = Math.round((100 - beforeLast) * 100) / 100;
  const groups = disciplines.map((d, i) => ({
    ...d,
    value: Math.round(slices.filter((s) => s.d === d.id).reduce((n, s) => n + s.pct, 0) * 100) / 100,
    color: VALUE_TINTS[i],
  }));
  return { slices, groups };
}
