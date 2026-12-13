"use client";

import { folios } from "@/lib/folios";
import { services } from "@/lib/seo";
import { useUI } from "@/components/chrome/ui-store";
import { ContraServiceCard } from "@/components/folio/contra-card";
import { prewarmFolio } from "@/components/folio/inspect-print";
import { ProofGlyph } from "@/components/folio/proof-glyph";
import { Kinetic, Reveal } from "@/components/ui/primitives";

export function Services() {
  const { open } = useUI();

  return (
    <section id="services" data-section="SERVICES" className="theme-sage relative">
      <div className="shell py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="t-mono text-fg-2">What we build</p>
            <Kinetic as="h2" text="Meet the SS Code Hub craft." className="t-display t-lg mt-5 max-w-[13ch]" />
          </div>
          <div className="lg:col-span-5">
            <p className="lede max-w-[35ch]">
              We design, build and ship the custom web platforms, Flutter apps, AI systems and automations growing businesses run on.
            </p>
            <button
              type="button"
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-fg underline decoration-hair-2 underline-offset-4 transition-colors hover:decoration-fg"
              onPointerEnter={() => prewarmFolio(folios[0])}
              onFocus={() => prewarmFolio(folios[0])}
              onClick={(e) => {
                e.currentTarget.focus({ preventScroll: true });
                open({ type: "folio", id: "web" });
              }}
            >
              <ProofGlyph className="h-4 w-4" />
              Inside the four hybrid plates ↗
            </button>
          </div>
        </div>

        <ul className="mt-14 grid gap-2 md:grid-cols-2 lg:gap-2.5" aria-label="Four engineering services">
          {folios.map((folio, i) => {
            const service = services.find((s) => s.slug === folio.slug)!;
            return (
              <Reveal as="li" key={folio.id} delay={(i % 2) * 80}>
                <ContraServiceCard folio={folio} service={service} index={i} />
              </Reveal>
            );
          })}
        </ul>

        <p className="mt-6 text-[12px] leading-relaxed text-fg-2">
          Hover or select any card to preview scope and pricing. Hybrid artwork adapted from Cleveland Museum of Art Open Access (CC0) miniatures—select any plate badge to compare with the source painting.
        </p>
      </div>
    </section>
  );
}
