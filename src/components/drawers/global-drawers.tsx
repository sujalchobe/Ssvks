"use client";

import { PrintRoom } from "@/components/folio/print-room";
import { AllocationDrawer } from "./allocation-drawer";
import { CheckoutDrawer } from "./checkout-drawer";
import { ApplyDrawer, MenuDrawer, ProjectDrawer, RefundDrawer } from "./form-drawers";

/** Every slide-over lives here so any page (and the navigation) can open it. */
export function GlobalDrawers() {
  return (
    <>
      <MenuDrawer />
      <PrintRoom />
      <AllocationDrawer />
      <CheckoutDrawer />
      <ProjectDrawer />
      <ApplyDrawer />
      <RefundDrawer />
    </>
  );
}
