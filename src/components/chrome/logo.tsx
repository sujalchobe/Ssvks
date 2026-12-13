import { cn } from "@/lib/utils";

/**
 * Custom-sculpted SS monogram SVG: crisp architectural strokes framed by a delicate
 * Deccan arch finial and vermilion registration point. Zero system-font ambiguity.
 */
export function SSMonogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 44" fill="none" aria-hidden className={className}>
      {/* Delicate pointed Deccan arch framing the monogram */}
      <path
        d="M5.5 34.5V16.5C5.5 11.4 10.6 7.4 18 4.2C25.4 7.4 30.5 11.4 30.5 16.5V34.5"
        stroke="currentColor"
        strokeOpacity="0.42"
        strokeWidth="1"
      />
      <circle cx="18" cy="2.2" r="1.15" fill="currentColor" fillOpacity="0.6" />
      {/* Sculpted geometric SS monogram */}
      <path
        d="M16 15.2H9.6V21.2H16V27.4H9.4"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M26.6 15.2H20.2V21.2H26.6V27.4H20"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Hairline rule & vermilion studio seal */}
      <path d="M11 32.5H15.2M20.8 32.5H25" stroke="currentColor" strokeOpacity="0.38" strokeWidth="0.9" />
      <circle cx="18" cy="32.5" r="1.75" style={{ fill: "var(--accent)" }} />
    </svg>
  );
}

/**
 * Top-anchored silk bookmark ribbon bearing the SS seal.
 * Anchored flush to top-0 (ZERO gap above!) with an heirloom inner border and crisp swallowtail notch.
 */
export function Ribbon({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("ss-ribbon-wrap relative block shrink-0 self-start", className)}>
      <span className="ss-ribbon relative flex h-[86px] w-[48px] items-start justify-center pt-[14px] text-cream transition-[height,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[scrolled=true]/nav:h-[74px] group-data-[scrolled=true]/nav:pt-[10px] group-hover/logo:h-[90px] group-data-[scrolled=true]/nav:group-hover/logo:h-[78px]">
        {/* Fine recessed gold-cream inner frame */}
        <span className="pointer-events-none absolute inset-x-[4px] top-0 bottom-[19px] border-x border-b border-cream/25 transition-colors duration-300 group-hover/logo:border-cream/55" />
        <SSMonogram className="relative h-[42px] w-[34px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:translate-y-[1.5px]" />
      </span>
    </span>
  );
}

/** Complete editorial header lockup: flush top-anchored SS ribbon + crisp serif wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("group/logo flex h-[var(--nav-h)] items-start gap-3.5", className)}>
      <Ribbon />
      <span className="flex h-full flex-col justify-center gap-[5px] leading-none">
        <span className="flex items-baseline gap-[6px] whitespace-nowrap">
          <span className="font-display text-[22px] font-semibold tracking-[-0.035em] text-ink">SS Code</span>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-deep">Hub</span>
        </span>
        <span className="hidden text-[9px] font-medium uppercase tracking-[0.22em] text-fg-2 sm:block">Web · App · AI Studio</span>
      </span>
    </span>
  );
}
