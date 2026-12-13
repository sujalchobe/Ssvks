import { NextResponse } from "next/server";
import { db } from "@/db";
import { payments } from "@/db/schema";
import { planFromKey } from "@/lib/content";
import { bad, clean, isUniqueViolation, makeReference, readJson } from "@/lib/server";
import { isIndianMobile } from "@/lib/utils";

export const runtime = "nodejs";

const REF = /^SSC-\d{6}-[A-Z0-9]{4}$/;
const MIN_ADVANCE = 100;
const MAX_ADVANCE = 500000;

export async function POST(req: Request) {
  try {
    const body = await readJson(req);
    if (!body) return bad("Invalid request.");

    const mode = body.mode === "full" ? "full" : body.mode === "advance" ? "advance" : null;
    if (!mode) return bad("Choose a payment mode.");

    const name = clean(body.name, 120);
    const whatsapp = clean(body.whatsapp, 16).replace(/\D/g, "");
    const utrRaw = clean(body.utr, 16).replace(/\s/g, "");
    const purpose = clean(body.purpose, 120);

    if (name.length < 2) return bad("Enter the name for the receipt.");
    if (!isIndianMobile(whatsapp)) return bad("Enter a valid 10-digit WhatsApp number.");
    if (utrRaw && !/^\d{12}$/.test(utrRaw)) return bad("A UTR is exactly 12 digits.");

    let amount: number;
    let description: string;
    let planKey: string | null = null;

    if (mode === "full") {
      const plan = planFromKey(clean(body.planKey, 32));
      if (!plan) return bad("Select a plan.");
      amount = plan.price; // never trust the client amount
      description = `${plan.label} — full plan payment`;
      planKey = plan.key;
    } else {
      amount = Math.round(Number(body.amount));
      if (!Number.isFinite(amount) || amount < MIN_ADVANCE || amount > MAX_ADVANCE) {
        return bad(`Advance must be between ₹${MIN_ADVANCE} and ₹${MAX_ADVANCE.toLocaleString("en-IN")}.`);
      }
      description = purpose ? `Advance deposit — ${purpose}` : "Custom advance deposit";
    }

    let reference = typeof body.reference === "string" && REF.test(body.reference) ? body.reference : makeReference("SSC");

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const [order] = await db
          .insert(payments)
          .values({ reference, mode, planKey, description, amount, name, whatsapp, utr: utrRaw || null })
          .returning();
        return NextResponse.json({ order }, { status: 201 });
      } catch (err) {
        if (!isUniqueViolation(err)) throw err;
        reference = makeReference("SSC");
      }
    }
    return bad("Could not allocate an order number. Please try again.", 500);
  } catch (err) {
    console.error("payments error", err);
    return bad("We could not record this payment. Please try again.", 500);
  }
}
