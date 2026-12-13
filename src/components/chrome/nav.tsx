"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { scrollToId, scrollToTop } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/ui/primitives";
import { useUI } from "./ui-store";
import { Logo } from "./logo";

export const NAV_LINKS = [
  { id: "services", label: "Services" },
  { id: "work", label: "Showcase Lab" },
  { id: "plans", label: "Plans" },
  { id: "studio", label: "About" },
  { id: "careers", label: "Careers" },
];

export function Nav() {
  const { open } = useUI();
  const onHome = usePathname() === "/";
  const bar = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const current = onHome ? active : null;

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      setScrolled(window.scrollY > 24);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const targets = NAV_LINKS.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [onHome]);

  const jump = (e: MouseEvent, id: string) => {
    if (!onHome) return;
    e.preventDefault();
    scrollToId(id, -80);
  };

  return (
    <header data-section="NAV" data-scrolled={scrolled} className="group/nav fixed inset-x-0 top-0 z-[60]">
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 transition-[background-color,box-shadow,backdrop-filter] duration-500",
          scrolled ? "bg-[rgba(241,236,226,0.92)] shadow-[0_1px_0_rgba(43,42,39,0.09)] backdrop-blur-xl" : "bg-transparent",
        )}
      />
      <div className="flex h-[var(--nav-h)] items-center justify-between gap-5 pl-4 pr-4 sm:pl-[var(--gutter)] sm:pr-[var(--gutter)]">
        <div className="flex h-full items-center gap-8 xl:gap-11">
          <Link
            href="/"
            aria-label="SS Code Hub, home"
            data-cursor="Home"
            onClick={(e) => {
              if (onHome) {
                e.preventDefault();
                scrollToTop();
              }
            }}
            className="h-full shrink-0"
          >
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {NAV_LINKS.map((link) => {
                const on = current === link.id;
                return (
                  <li key={link.id}>
                    <Link
                      href={`/#${link.id}`}
                      onClick={(e) => jump(e, link.id)}
                      aria-current={on ? "true" : undefined}
                      className={cn(
                        "relative flex h-10 items-center rounded-full px-3.5 text-[15px] transition-[background-color,color] duration-300",
                        on ? "bg-ink text-cream" : "text-ink/80 hover:bg-[rgba(43,42,39,0.06)] hover:text-ink",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="btn hidden !h-11 !border-[rgba(43,42,39,0.28)] !px-5 !text-ink lg:inline-flex"
            onClick={() => open({ type: "checkout", mode: "advance" })}
          >
            Pay advance
          </button>
          <Magnetic className="hidden sm:inline-flex">
            <button type="button" className="btn btn-solid group !h-11 !px-5" onClick={() => open({ type: "project" })}>
              Start a project
              <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </button>
          </Magnetic>
          <button
            type="button"
            aria-haspopup="dialog"
            className="group flex h-11 items-center gap-2.5 rounded-full border border-[rgba(43,42,39,0.28)] pl-4 pr-3.5 text-[14px] text-ink transition-colors hover:border-ink lg:hidden"
            onClick={() => open({ type: "menu" })}
          >
            Menu
            <span aria-hidden className="grid gap-[4.5px]">
              <span className="block h-[1.5px] w-4 bg-ink transition-transform duration-300 group-hover:translate-x-px" />
              <span className="block h-[1.5px] w-2.5 justify-self-end bg-ink transition-all duration-300 group-hover:w-4" />
            </span>
          </button>
        </div>
      </div>

      <span
        aria-hidden
        ref={bar}
        className="pointer-events-none absolute inset-x-0 bottom-0 block h-[1.5px] origin-left bg-teal/70"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
