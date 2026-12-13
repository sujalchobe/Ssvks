"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/motion";

/** Mounted last on the home page: re-measures every ScrollTrigger once layout, pins and fonts have settled. */
export function HomeFx() {
  useEffect(() => {
    const refresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    const id = window.setTimeout(refresh, 120);
    document.fonts?.ready.then(refresh).catch(() => undefined);
    return () => window.clearTimeout(id);
  }, []);
  return null;
}
