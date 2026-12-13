"use client";

import type { Folio } from "@/lib/folios";
import { useUI } from "@/components/chrome/ui-store";
import { ProofGlyph } from "./proof-glyph";

const warmed = new Set<string>();

/** Prewarm only the explicitly inspected work. The print room uses the same local URLs. */
export function prewarmFolio(folio: Folio) {
  if (typeof window === "undefined") return;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;
  for (const src of [folio.art]) {
    if (warmed.has(src)) continue;
    warmed.add(src);
    const image = new window.Image();
    image.decoding = "async";
    image.src = src;
  }
}

export function InspectPrint({ folio }: { folio: Folio }) {
  const { open } = useUI();
  return <button
    type="button"
    className="folio-inspect"
    aria-haspopup="dialog"
    aria-label={`Inspect ${folio.title} illustration`}
    onPointerEnter={(e) => { if (e.pointerType === "mouse") prewarmFolio(folio); }}
    onFocus={() => prewarmFolio(folio)}
    onClick={(e) => { e.currentTarget.focus({ preventScroll: true }); open({ type: "folio", id: folio.id }); }}
  >
    <ProofGlyph className="h-4 w-4" /> Inspect print
  </button>;
}
