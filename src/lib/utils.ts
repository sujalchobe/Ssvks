import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const UPI_ID = "7507156183@axl";
export const UPI_NAME = "SS Code Hub";
export const WHATSAPP = "917507156183";
export const SUPPORT_EMAIL = "support@sscodehub.in";

/** GST rate used for the inclusive breakdown on receipts. */
export const GST_RATE = 0.18;

export function inr(amount: number, paise = false) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: paise ? 2 : 0,
    maximumFractionDigits: paise ? 2 : 0,
  }).format(amount);
}

export function gstSplit(total: number) {
  const base = Math.round((total / (1 + GST_RATE)) * 100) / 100;
  return { base, gst: Math.round((total - base) * 100) / 100 };
}

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

/** Query string shared by the QR code and every UPI deep link. */
export function upiQuery(amount: number, note: string) {
  return `pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(note)}`;
}

/** Client-side order reference, e.g. SSC-260114-7F3K (IST date). */
export function clientRef(prefix = "SSC") {
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
  const stamp = ist.toISOString().slice(2, 10).replace(/-/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let tail = "";
  for (let i = 0; i < 4; i++) tail += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `${prefix}-${stamp}-${tail}`;
}

export function formatIST(date: string | Date) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isIndianMobile = (v: string) => /^[6-9]\d{9}$/.test(v);
