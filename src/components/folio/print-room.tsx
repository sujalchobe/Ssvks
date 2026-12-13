"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { folioPreviews } from "@/lib/folio-previews";
import { prewarmFolio } from "./inspect-print";
import { folios, type Folio } from "@/lib/folios";
import { useUI } from "@/components/chrome/ui-store";

import { ProofGlyph } from "./proof-glyph";

function Proof({ folio }: { folio: Folio }) {
  const [detail, setDetail] = useState(false);
  const focus = folio.focus;
  return <div className="min-w-0">
    <div className="proof-view-switch" role="group" aria-label="Illustration magnification">
      <button type="button" aria-pressed={!detail} onClick={() => setDetail(false)}>Full plate</button>
      <button type="button" aria-pressed={detail} onClick={() => setDetail(true)}>Gesture detail <span aria-hidden>＋</span></button>
    </div>
    <div className="proof-stage" data-detail={detail} style={{ "--focus": focus, background: folio.paper } as CSSProperties}>
      <Image src={folio.art} alt={folio.alt} unoptimized loading="eager" fetchPriority="high" placeholder="blur" blurDataURL={folioPreviews[folio.id].edition} fill sizes="(min-width: 1000px) 660px, 92vw" className="object-contain" />

    </div>
    <p className="mt-3 text-[12px] leading-relaxed text-fg-2">View the original painting via the museum record.</p>
  </div>;
}

/** This proof room is also available from every service landing page. All artwork
 * is served locally; neither the museum nor a third-party image service is required. */
export function PrintRoom() {
  const { drawer, open, close } = useUI();
  const index = drawer?.type === "folio" ? folios.findIndex((f) => f.id === drawer.id) : -1;
  const folio = folios[index];
  const returnTo = useRef<HTMLElement | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const turn = (n: number) => open({ type: "folio", id: folios[(index + n + folios.length) % folios.length].id });

  return <Dialog.Root open={Boolean(folio)} onOpenChange={(v) => { if (!v) close(); }}>
    {folio && <Dialog.Portal>
      <Dialog.Overlay className="proof-backdrop" />
      <Dialog.Content data-lenis-prevent className="proof-dialog theme-paper" aria-describedby="print-room-description"
        onOpenAutoFocus={(e) => { e.preventDefault(); returnTo.current = document.activeElement as HTMLElement | null; title.current?.focus({ preventScroll: true }); }}
        onCloseAutoFocus={(e) => { e.preventDefault(); if (returnTo.current?.isConnected) returnTo.current.focus({ preventScroll: true }); }}>
        <header className="proof-masthead"><span className="flex items-center gap-3"><ProofGlyph className="h-5 w-5" />SS Code Hub <span className="hidden text-fg-2 sm:inline">/ The print room</span></span>
          <Dialog.Close className="proof-close" aria-label="Close print room"><span>Close</span><span aria-hidden>×</span></Dialog.Close>
        </header>
        <div className="proof-main">
          <Proof key={folio.id} folio={folio} />
          <div className="proof-description">
            <p className="folio-eyebrow">Atelier editions <span aria-hidden>·</span> Plate {folio.roman} of IV</p>
            <Dialog.Title ref={title} tabIndex={-1} className="proof-title">{folio.title}.</Dialog.Title>
            <Dialog.Description id="print-room-description" className="mt-4 font-display text-[22px] leading-[1.25] tracking-[-.025em]">{folio.transformation}</Dialog.Description>
            <p className="mt-4 text-[14px] leading-[1.75] text-fg-2">{folio.note}</p>
            <div className="source-colophon"><p className="folio-eyebrow">The source</p>
              <cite className="mt-2 block font-display text-[18px] leading-snug">{folio.sourceTitle}</cite>
              <p className="mt-1 text-[12px] leading-[1.65] text-fg-2">{folio.sourceDate} · {folio.museum}<br />{folio.accession} · Open Access, CC0</p>
              <a href={folio.sourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-9 items-center gap-2 text-[12px] underline underline-offset-4">Museum record <span aria-hidden>↗</span></a>
            </div>
            <Link href={`/services/${folio.slug}`} onClick={close} className="btn btn-solid mt-5 !h-11 !px-5 !text-[13px]">Explore {folio.service.toLowerCase()} <span aria-hidden>→</span></Link>
          </div>
        </div>
        <footer className="proof-pagination"><button type="button" onPointerEnter={() => prewarmFolio(folios[(index + 3) % 4])} onClick={() => turn(-1)} aria-label="Previous illustration"><span aria-hidden>←</span> Previous plate</button>
          <span className="font-display text-[16px] italic" aria-live="polite">{folio.roman} / IV</span>
          <button type="button" onPointerEnter={() => prewarmFolio(folios[(index + 1) % 4])} onClick={() => turn(1)} aria-label="Next illustration">Next plate <span aria-hidden>→</span></button>
        </footer>
      </Dialog.Content>
    </Dialog.Portal>}
  </Dialog.Root>;
}
