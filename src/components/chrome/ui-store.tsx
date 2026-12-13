"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { PlanKey, PlanTrack, TierId } from "@/lib/content";
import { getLenis } from "@/lib/motion";
import type { FolioId } from "@/lib/folios";

export type Drawer =
  | { type: "folio"; id: FolioId }
  | { type: "checkout"; mode: "full" | "advance"; planKey?: PlanKey }
  | { type: "project"; service?: string; tier?: string }
  | { type: "apply"; roleId?: string }
  | { type: "allocation"; tier: TierId; track: PlanTrack }
  | { type: "refund" }
  | { type: "menu" };

type UI = {
  drawer: Drawer | null;
  open: (drawer: Drawer) => void;
  close: () => void;
  xray: boolean;
  toggleXray: () => void;
  capability: string;
  setCapability: (id: string) => void;
};

const Ctx = createContext<UI | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [drawer, setDrawer] = useState<Drawer | null>(null);
  const [xray, setXray] = useState(false);
  const [capability, setCapability] = useState("");

  const open = useCallback((next: Drawer) => setDrawer(next), []);
  const close = useCallback(() => setDrawer(null), []);
  const toggleXray = useCallback(() => setXray((v) => !v), []);

  // Blueprint mode lives on <html> so plain CSS can draw the inspection overlays.
  useEffect(() => {
    document.documentElement.classList.toggle("xray", xray);
  }, [xray]);

  // One source of truth for the smooth-scroll lock while any drawer is open.
  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;
    if (drawer) lenis.stop();
    else lenis.start();
  }, [drawer]);

  // Press "X" anywhere (outside form fields) to toggle blueprint mode.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "x" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      setXray((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({ drawer, open, close, xray, toggleXray, capability, setCapability }),
    [drawer, open, close, xray, toggleXray, capability],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useUI() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}

/** Keeps the last non-null value so drawer content survives its exit animation. */
export function useLast<T>(value: T | null): T | null {
  const [last, setLast] = useState<T | null>(value);
  if (value !== null && value !== last) setLast(value);
  return value ?? last;
}
