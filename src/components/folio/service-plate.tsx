"use client";

import Image from "next/image";
import { folioPreviews } from "@/lib/folio-previews";
import { folioCredit, folios, type FolioId } from "@/lib/folios";
import { useUI } from "@/components/chrome/ui-store";
import { prewarmFolio } from "./inspect-print";
import { ProofGlyph } from "./proof-glyph";

/** Full-bleed framed studio artwork for /services/[slug] pages with a clean compare trigger. */
export function ServicePlate({ id }: { id: FolioId }) {
  const { open } = useUI();
  const f = folios.find((p) => p.id === id)!;

  return (
    <figure className="mx-auto w-full max-w-[600px]">
      <div
        className="relative aspect-[5/4] w-full overflow-hidden rounded-[8px] shadow-[0_24px_50px_-28px_rgba(32,47,40,0.45)]"
        style={{ backgroundColor: f.paper }}
      >
        <Image
          src={f.art}
          alt={f.alt}
          fill
          priority
          placeholder="blur"
          blurDataURL={folioPreviews[f.id].edition}
          sizes="(min-width: 1024px) 44vw, 94vw"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="block font-display text-[22px] italic leading-tight tracking-[-0.025em]">
            Plate {f.roman} — {f.title}
          </span>
          <span className="mt-1 block max-w-[52ch] text-[12px] leading-relaxed text-fg-2">{folioCredit(f)}</span>
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`Inspect ${f.title} illustration`}
          onPointerEnter={() => prewarmFolio(f)}
          onFocus={() => prewarmFolio(f)}
          onClick={(e) => {
            e.currentTarget.focus({ preventScroll: true });
            open({ type: "folio", id: f.id });
          }}
          className="btn !h-10 shrink-0 !px-4 !text-[13px]"
        >
          <ProofGlyph className="h-4 w-4" />
          Compare source
        </button>
      </figcaption>
    </figure>
  );
}
