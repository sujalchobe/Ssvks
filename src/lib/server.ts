import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** e.g. SSC-260114-7F3K — date stamp is IST. */
export function makeReference(prefix: string) {
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
  const stamp = ist.toISOString().slice(2, 10).replace(/-/g, "");
  const bytes = randomBytes(4);
  let tail = "";
  for (let i = 0; i < 4; i++) tail += ALPHABET[bytes[i] % ALPHABET.length];
  return `${prefix}-${stamp}-${tail}`;
}

export const clean = (value: unknown, max = 500) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export function isUniqueViolation(err: unknown) {
  const e = err as { code?: string; cause?: { code?: string } };
  return e?.code === "23505" || e?.cause?.code === "23505";
}

export async function readJson(req: Request) {
  return (await req.json().catch(() => null)) as Record<string, unknown> | null;
}
