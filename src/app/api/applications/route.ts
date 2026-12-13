import { NextResponse } from "next/server";
import { db } from "@/db";
import { applications } from "@/db/schema";
import { roles, TALENT_NETWORK } from "@/lib/content";
import { bad, clean, makeReference, readJson } from "@/lib/server";
import { isEmail, isIndianMobile } from "@/lib/utils";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await readJson(req);
    if (!body) return bad("Invalid request.");

    const roleId = clean(body.roleId, 40);
    const role = roles.find((r) => r.id === roleId);
    const roleTitle = role?.title ?? (roleId === TALENT_NETWORK.id ? TALENT_NETWORK.title : "");

    const name = clean(body.name, 120);
    const email = clean(body.email, 200).toLowerCase();
    const phone = clean(body.phone, 16).replace(/\D/g, "");
    const portfolio = clean(body.portfolio, 300);
    const note = clean(body.note, 3000);

    if (!roleTitle) return bad("Select a track to apply for.");
    if (name.length < 2) return bad("Enter your full name.");
    if (!isEmail(email)) return bad("Enter a valid email address.");
    if (!isIndianMobile(phone)) return bad("Enter a valid 10-digit mobile number.");
    if (portfolio && !/^https?:\/\/\S+\.\S+/.test(portfolio)) return bad("Portfolio link should start with http:// or https://");
    if (note.length < 20) return bad("Tell us a little more about yourself (20+ characters).");

    const [row] = await db
      .insert(applications)
      .values({ reference: makeReference("APP"), roleId, roleTitle, name, email, phone, portfolio: portfolio || null, note })
      .returning({ reference: applications.reference });

    return NextResponse.json({ reference: row.reference }, { status: 201 });
  } catch (err) {
    console.error("application error", err);
    return bad("We could not submit your application. Please try again.", 500);
  }
}
