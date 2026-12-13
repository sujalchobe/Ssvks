import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { applications } from "@/db/schema";
import { bad, clean, readJson } from "@/lib/server";
import { isEmail } from "@/lib/utils";

export const runtime = "nodejs";

/** Intern portal sign-in: email + application ID → application record. */
export async function POST(req: Request) {
  try {
    const body = await readJson(req);
    if (!body) return bad("Invalid request.");

    const email = clean(body.email, 200).toLowerCase();
    const reference = clean(body.reference, 32).toUpperCase();

    if (!isEmail(email)) return bad("Enter the email you applied with.");
    if (!/^APP-\d{6}-[A-Z0-9]{4}$/.test(reference)) return bad("Application IDs look like APP-260114-7F3K.");

    const [row] = await db
      .select({
        reference: applications.reference,
        name: applications.name,
        roleTitle: applications.roleTitle,
        status: applications.status,
        createdAt: applications.createdAt,
      })
      .from(applications)
      .where(and(eq(applications.email, email), eq(applications.reference, reference)))
      .limit(1);

    if (!row) return bad("No application matches that email and ID. Check both and try again.", 404);
    return NextResponse.json({ application: row });
  } catch (err) {
    console.error("intern lookup error", err);
    return bad("The portal is unavailable right now. Please try again.", 500);
  }
}
