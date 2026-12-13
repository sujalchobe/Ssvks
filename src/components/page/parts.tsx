"use client";

import Image from "next/image";
import Link from "next/link";
import type { Faq } from "@/lib/seo";
import { projectMedia } from "@/lib/project-media";
import { cn } from "@/lib/utils";
import { useUI } from "@/components/chrome/ui-store";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-fg-2">
        {items.map((item, i) => (
          <li key={item.path} className="flex items-center gap-2">
            {i < items.length - 1 ? (
              <>
                <Link href={item.path} className="sweep transition-colors hover:text-fg">
                  {item.name}
                </Link>
                <span aria-hidden>/</span>
              </>
            ) : (
              <span aria-current="page" className="text-fg">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ProjectButton({
  service,
  tier,
  label = "Start a project",
  variant = "solid",
  className,
}: {
  service?: string;
  tier?: string;
  label?: string;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const { open } = useUI();
  return (
    <button type="button" className={cn("btn", variant === "solid" && "btn-solid", className)} onClick={() => open({ type: "project", service, tier })}>
      {label}
    </button>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-hair-2">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-hair-2">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-[clamp(1.2rem,1.8vw,1.5rem)] leading-snug tracking-[-0.02em]">{f.q}</h3>
            <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-hair-2 text-[18px] transition-transform duration-300 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-[62ch] pb-7 pr-14 text-[16px] leading-[1.7] text-fg-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** A real product screenshot in a browser frame, on a coloured, half-toned mat. */
export function ProjectShot({ id, tone, alt, priority = false, image }: { id: string; tone: string; alt: string; priority?: boolean; image?: string }) {
  const media = projectMedia[id];
  return (
    <div className="halftone relative overflow-hidden rounded-[8px] p-[6%]" style={{ background: tone }}>
      <div className="work-browser relative z-[1] overflow-hidden rounded-[8px] bg-[#fbf8f1]">
        <div className="flex h-7 items-center gap-1 border-b border-black/10 px-3" aria-hidden>
          <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
          <span className="ml-3 truncate text-[11px] text-[#5d5a52]">{media.address}</span>
        </div>
        <div className="relative aspect-[16/10]">
          <Image src={image ?? media.image} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 52vw, 92vw" className="object-cover object-top" />
        </div>
      </div>
    </div>
  );
}
