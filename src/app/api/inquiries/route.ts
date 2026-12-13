import { NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { bad, clean, makeReference, readJson } from "@/lib/server";
import { isEmail, isIndianMobile } from "@/lib/utils";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await readJson(req);
    if (!body) return bad("Invalid request.");

    const name = clean(body.name, 120);
    const email = clean(body.email, 200).toLowerCase();
    const whatsapp = clean(body.whatsapp, 16).replace(/\D/g, "");
    const service = clean(body.service, 80) || "Not specified";
    const tier = clean(body.tier, 40) || "Not sure yet";
    const brief = clean(body.brief, 4000);

    if (name.length < 2) return bad("Enter your name.");
    if (!isEmail(email)) return bad("Enter a valid email address.");
    if (whatsapp && !isIndianMobile(whatsapp)) return bad("Enter a valid 10-digit WhatsApp number, or leave it blank.");
    if (brief.length < 20) return bad("Add a little more detail to the brief (20+ characters).");

    const [row] = await db
      .insert(inquiries)
      .values({ reference: makeReference("INQ"), name, email, whatsapp: whatsapp || null, service, tier, brief })
      .returning({ reference: inquiries.reference });

    return NextResponse.json({ reference: row.reference }, { status: 201 });
  } catch (err) {
    console.error("inquiry error", err);
    return bad("We could not send your brief. Please try again.", 500);
  }
}
