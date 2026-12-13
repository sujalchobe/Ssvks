"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const WIDTH = {
  sm: "sm:max-w-[460px]",
  md: "sm:max-w-[560px]",
  lg: "sm:max-w-[860px]",
} as const;

/** Slide-over drawer: Radix Dialog for focus/aria, Framer spring for the tactile travel. */
export function Sheet({
  open,
  onClose,
  code,
  title,
  children,
  footer,
  tone = "paper",
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  code: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  tone?: "dark" | "paper";
  size?: keyof typeof WIDTH;
}) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount key="sheet">
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[90] bg-[#1d2b2c]/40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                data-lenis-prevent
                className={cn(
                  "fixed right-0 top-0 z-[100] flex h-dvh w-full flex-col overflow-hidden border-l border-hair outline-none shadow-[-12px_0_48px_rgba(32,33,31,0.12)] sm:rounded-l-[18px]",
                  WIDTH[size],
                  tone === "paper" ? "theme-paper" : "theme-dark",
                )}
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 330, damping: 38, mass: 0.9 }}
              >
                <header className="flex h-[72px] shrink-0 items-center justify-between gap-4 border-b border-hair px-6">
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span className="t-mono shrink-0 text-fg-2">{code}</span>
                    <Dialog.Title className="truncate font-display text-[22px] tracking-[-0.025em]">{title}</Dialog.Title>
                  </div>
                  <Dialog.Close data-cursor="CLOSE" className="btn !h-10 shrink-0 !px-4 !text-[14px]">
                    Close
                  </Dialog.Close>
                </header>
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
                {footer ? <div className="shrink-0 border-t border-hair bg-bg px-6 py-4">{footer}</div> : null}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
