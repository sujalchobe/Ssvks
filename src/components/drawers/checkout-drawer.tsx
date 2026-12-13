"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { planFromKey, REFUND_POLICY, type PlanKey } from "@/lib/content";
import { clientRef, cn, formatIST, gstSplit, GST_RATE, inr, isIndianMobile, SUPPORT_EMAIL, UPI_ID, upiQuery, waLink } from "@/lib/utils";
import { useUI } from "@/components/chrome/ui-store";
import { Field } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/sheet";

const SESSION = 300; // seconds
const PRESETS = [1000, 2500, 5000, 10000];
const MIN = 100;
const MAX = 500000;
const PLAN_OPTIONS: PlanKey[] = ["web-basic", "web-standard", "web-premium", "app-basic", "app-standard", "app-premium"];
const APPS = [
  { label: "GPay", scheme: "tez://upi/pay?" },
  { label: "PhonePe", scheme: "phonepe://pay?" },
  { label: "Paytm", scheme: "paytmmp://pay?" },
  { label: "CRED", scheme: "credpay://upi/pay?" },
  { label: "Other UPI", scheme: "upi://pay?" },
];
const STEPS: [short: string, long: string][] = [
  ["Amount", "Amount"],
  ["UPI", "Pay via UPI"],
  ["Receipt", "Receipt"],
];

type Order = {
  reference: string;
  mode: string;
  description: string;
  amount: number;
  name: string;
  whatsapp: string;
  utr: string | null;
  createdAt: string;
};

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);
const gstLabel = `GST @ ${Math.round(GST_RATE * 100)}% (included)`;

/** Self-contained Swiss-style receipt document — used for both print and download. */
function receiptHtml(o: Order) {
  const { base, gst } = gstSplit(o.amount);
  const row = (k: string, v: string) => `<div class="row"><span class="mono">${k}</span><span>${v}</span></div>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.reference)} — SS Code Hub receipt</title><style>
*{box-sizing:border-box}body{margin:0;padding:48px 24px;background:#fff;color:#0a0a0c;font:14px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.wrap{max-width:640px;margin:0 auto;border:1px solid #0a0a0c}
.head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding:24px;border-bottom:1px solid #0a0a0c}
h1{margin:0;font-size:26px;letter-spacing:-.03em;line-height:1}
.mono{font:11px/1.5 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.08em;text-transform:uppercase;color:#565861}
.row{display:flex;justify-content:space-between;gap:24px;padding:11px 24px;border-bottom:1px solid rgba(10,10,12,.14)}
.row span:last-child{text-align:right}
.total{font-size:20px;font-weight:600;border-bottom:1px solid #0a0a0c}
.note{padding:16px 24px;font-size:12px;color:#565861}
@media print{body{padding:0}}
</style></head><body><div class="wrap">
<div class="head"><div><div class="mono">Payment receipt</div><h1>SS CODE HUB</h1></div><div class="mono" style="text-align:right">Order ID<br><span style="color:#0a0a0c">${esc(o.reference)}</span></div></div>
${row("Date", esc(formatIST(o.createdAt)) + " IST")}
${row("Billed to", esc(o.name))}
${row("WhatsApp", "+91 " + esc(o.whatsapp))}
${row("Method", "Direct UPI · " + UPI_ID)}
${row("Ref / UTR", o.utr ? esc(o.utr) : "To be shared on WhatsApp")}
${row("Status", "Awaiting verification")}
${row("Item", esc(o.description))}
${row("Taxable value", inr(base, true))}
${row(gstLabel, inr(gst, true))}
<div class="row total"><span>Total</span><span>${inr(o.amount, true)}</span></div>
<div class="note">Payments are verified manually against your UTR or payment screenshot; confirmation is sent to your WhatsApp number. Refunds: ${esc(REFUND_POLICY)}</div>
<div class="note" style="border-top:1px solid rgba(10,10,12,.14)">Support: ${SUPPORT_EMAIL} · SS Code Hub, Chhatrapati Sambhajinagar, Maharashtra, India · © 2026 SS Code Hub</div>
</div></body></html>`;
}

function printReceipt(o: Order) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
  frame.srcdoc = receiptHtml(o);
  frame.onload = () => {
    frame.contentWindow?.focus();
    frame.contentWindow?.print();
    window.setTimeout(() => frame.remove(), 2000);
  };
  document.body.appendChild(frame);
}

function downloadReceipt(o: Order) {
  const url = URL.createObjectURL(new Blob([receiptHtml(o)], { type: "text/html" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${o.reference}-receipt.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function RefundNote() {
  return (
    <Accordion.Root type="single" collapsible className="border border-hair">
      <Accordion.Item value="refund">
        <Accordion.Header>
          <Accordion.Trigger className="t-mono group flex w-full items-center justify-between px-3 py-3 text-left">
            Refund policy
            <span aria-hidden className="font-mono text-[16px] leading-none transition-transform duration-300 group-data-[state=open]:rotate-45">
              +
            </span>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content className="acc-content">
          <p className="px-3 pb-3 text-[13px] leading-relaxed text-fg-2">{REFUND_POLICY}</p>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}

export function CheckoutDrawer() {
  const { drawer, close, open: openDrawer } = useUI();
  const active = drawer?.type === "checkout" ? drawer : null;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [mode, setMode] = useState<"full" | "advance">("advance");
  const [planKey, setPlanKey] = useState<PlanKey>("web-standard");
  const [advance, setAdvance] = useState(5000);
  const [custom, setCustom] = useState("");
  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [utr, setUtr] = useState("");
  const [ref, setRef] = useState("");
  const [left, setLeft] = useState(SESSION);
  const deadline = useRef(0);
  const [copied, setCopied] = useState(false);
  const [hint, setHint] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  // Fresh session every time the drawer is opened.
  useEffect(() => {
    if (!active) return;
    setStep(1);
    setMode(active.mode);
    if (active.planKey) setPlanKey(active.planKey);
    setOrder(null);
    setErrors({});
    setUtr("");
    setHint("");
    setCopied(false);
  }, [active]);

  // Live 05:00 session countdown while the UPI panel is on screen.
  useEffect(() => {
    if (!active || step !== 2) return;
    const update = () => setLeft(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000)));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [active, step, ref]);

  const plan = planFromKey(planKey);
  const amount = mode === "full" ? (plan?.price ?? 0) : advance;
  const description = mode === "full" ? `${plan?.label ?? "Plan"} — full plan payment` : purpose.trim() ? `Advance deposit — ${purpose.trim()}` : "Custom advance deposit";
  const query = upiQuery(amount, ref || "SS Code Hub");
  const expired = left <= 0;
  const mmss = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;

  const startSession = () => {
    setRef(clientRef());
    deadline.current = Date.now() + SESSION * 1000;
    setLeft(SESSION);
  };

  function toPay(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Enter the name this receipt should be issued to.";
    if (mode === "advance" && (amount < MIN || amount > MAX)) errs.amount = `Enter an amount between ${inr(MIN)} and ${inr(MAX)}.`;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    startSession();
    setStep(2);
  }

  async function copyUpi() {
    try {
      await navigator.clipboard.writeText(UPI_ID);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = UPI_ID;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  async function confirm() {
    const errs: Record<string, string> = {};
    if (!isIndianMobile(whatsapp)) errs.whatsapp = "Enter a 10-digit mobile number starting with 6–9.";
    if (utr && !/^\d{12}$/.test(utr)) errs.utr = "A UTR is exactly 12 digits. Leave it blank to share later.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference: ref, mode, planKey: mode === "full" ? planKey : undefined, amount, name, whatsapp, utr, purpose }),
      });
      const json = (await res.json()) as { order?: Order; error?: string };
      if (!res.ok || !json.order) throw new Error(json.error ?? "We could not record this payment.");
      setOrder(json.order);
      setStep(3);
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "We could not record this payment." });
    } finally {
      setBusy(false);
    }
  }

  const footer =
    step === 1 ? (
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono tabular-nums">
          <span className="t-mono block text-fg-2">Payable</span>
          <span className="text-[22px] tracking-[-0.03em]">{inr(amount)}</span>
        </p>
        <button type="submit" form="checkout-amount" className="btn btn-accent">
          Continue to UPI →
        </button>
      </div>
    ) : step === 2 ? (
      <div className="flex items-center justify-between gap-3">
        <button type="button" className="btn" onClick={() => setStep(1)}>
          ← Back
        </button>
        <button type="button" className="btn btn-accent" disabled={busy} onClick={confirm}>
          {busy ? "Recording…" : "I've paid — get receipt"}
        </button>
      </div>
    ) : (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button type="button" className="btn" onClick={() => order && printReceipt(order)}>
            Print
          </button>
          <button type="button" className="btn" onClick={() => order && downloadReceipt(order)}>
            Download
          </button>
        </div>
        <button type="button" className="btn btn-solid" onClick={close}>
          Done
        </button>
      </div>
    );

  return (
    <Sheet open={Boolean(active)} onClose={close} code="PAY-01" title="Direct UPI checkout" footer={footer}>
      {/* stepper */}
      <ol className="grid grid-cols-3 border-b border-hair" aria-label="Checkout progress">
        {STEPS.map(([short, label], i) => (
          <li
            key={label}
            aria-current={step === i + 1 ? "step" : undefined}
            className={cn("t-mono relative border-l border-hair px-4 py-3 first:border-l-0", step >= i + 1 ? "text-fg" : "text-fg-2")}
          >
            <span className="text-fg-2">0{i + 1}</span> <span className="sm:hidden">{short}</span>
            <span className="hidden sm:inline">{label}</span>
            {step === i + 1 ? <motion.span layoutId="checkout-step" className="absolute inset-x-0 bottom-0 h-px bg-accent" /> : null}
          </li>
        ))}
      </ol>

      {/* STEP 1 — amount */}
      {step === 1 ? (
        <form id="checkout-amount" onSubmit={toPay} noValidate className="space-y-6 p-5">
          <div role="radiogroup" aria-label="Payment mode" className="grid grid-cols-2 border border-hair-2 p-1">
            {(
              [
                ["full", "Full plan payment"],
                ["advance", "Custom advance deposit"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={mode === value}
                onClick={() => setMode(value)}
                className={cn("t-mono relative h-11 px-2 transition-colors", mode === value ? "text-bg" : "text-fg-2 hover:text-fg")}
              >
                {mode === value ? (
                  <motion.span layoutId="checkout-mode" className="absolute inset-0 bg-fg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                ) : null}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>

          {mode === "full" ? (
            <fieldset>
              <legend className="field-label">Select plan</legend>
              <div className="border border-hair-2">
                {PLAN_OPTIONS.map((key, i) => {
                  const p = planFromKey(key);
                  if (!p) return null;
                  const checked = key === planKey;
                  return (
                    <label
                      key={key}
                      className={cn("flex cursor-pointer items-center justify-between gap-4 px-3 py-3.5 transition-colors", i > 0 && "border-t border-hair", checked ? "bg-s2" : "hover:bg-s1")}
                    >
                      <span className="flex items-center gap-3">
                        <input type="radio" name="plan" value={key} checked={checked} onChange={() => setPlanKey(key)} className="peer sr-only" />
                        <span aria-hidden className={cn("h-3 w-3 border", checked ? "border-accent bg-accent" : "border-hair-2")} />
                        <span className="text-[14px] peer-focus-visible:underline">{p.label}</span>
                      </span>
                      <span className="font-mono text-[13px] tabular-nums">{inr(p.price)}</span>
                    </label>
                  );
                })}
              </div>
              <p className="mt-2 text-[12px] leading-snug text-fg-2">
                Need more than Premium?{" "}
                <button type="button" className="sweep text-fg" onClick={() => openDrawer({ type: "project", tier: "Premium" })}>
                  Request a quote
                </button>
              </p>
            </fieldset>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="field-label">Quick presets</p>
                <div className="grid grid-cols-4 gap-2">
                  {PRESETS.map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={advance === value && !custom}
                      onClick={() => {
                        setAdvance(value);
                        setCustom("");
                      }}
                      className={cn(
                        "h-11 border font-mono text-[13px] tabular-nums transition-colors",
                        advance === value && !custom ? "border-fg bg-fg text-bg" : "border-hair-2 hover:border-fg",
                      )}
                    >
                      {inr(value)}
                    </button>
                  ))}
                </div>
              </div>
              <Field label="Custom amount (INR)" htmlFor="co-custom" error={errors.amount} hint="Agree the advance with us first so it is applied to the right scope.">
                <div className="relative">
                  <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-[14px] text-fg-2">
                    ₹
                  </span>
                  <input
                    id="co-custom"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="Enter amount"
                    className="field pl-8 font-mono tabular-nums"
                    aria-invalid={Boolean(errors.amount)}
                    value={custom}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
                      setCustom(digits);
                      setAdvance(digits ? Number(digits) : 0);
                    }}
                  />
                </div>
              </Field>
              <Field label="What is this advance for? (optional)" htmlFor="co-purpose">
                <input id="co-purpose" className="field" placeholder="e.g. Bakery website" maxLength={80} value={purpose} onChange={(e) => setPurpose(e.target.value)} />
              </Field>
            </div>
          )}

          <Field label="Name on receipt" htmlFor="co-name" error={errors.name}>
            <input id="co-name" className="field" autoComplete="name" placeholder="Full name or business name" aria-invalid={Boolean(errors.name)} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>

          <RefundNote />
        </form>
      ) : null}

      {/* STEP 2 — direct UPI */}
      {step === 2 ? (
        <div className="space-y-6 p-5">
          <div className="flex items-end justify-between gap-4 border-b border-hair pb-4">
            <div className="min-w-0">
              <p className="t-mono text-fg-2">Order {ref}</p>
              <p className="mt-1 truncate text-[14px]">{description}</p>
            </div>
            <p className="shrink-0 font-mono text-[26px] leading-none tracking-[-0.04em] tabular-nums">{inr(amount)}</p>
          </div>

          <div className="grid grid-cols-[148px_1fr] gap-4 sm:grid-cols-[212px_1fr] sm:gap-5">
            <div className="relative self-start border border-hair-2 bg-paper p-3" data-native-cursor>
              <QRCodeSVG value={`upi://pay?${query}`} size={186} level="M" bgColor="#f4f3ef" fgColor="#050506" marginSize={0} className={cn("block h-auto w-full", expired && "opacity-10")} title={`UPI QR code to pay ${inr(amount)} to SS Code Hub`} />
              {expired ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-3 text-center text-[#050506]">
                  <p className="t-mono">Session expired</p>
                  <button type="button" className="t-mono border border-[#050506] px-3 py-2 hover:bg-[#050506] hover:text-paper" onClick={startSession}>
                    New 05:00 session
                  </button>
                </div>
              ) : null}
            </div>

            <div className="space-y-4">
              <div>
                <p className="t-mono text-fg-2">Session expires in</p>
                <p className={cn("font-mono text-[34px] leading-none tracking-[-0.04em] tabular-nums", left <= 60 && "text-accent")} role="timer" aria-live="off">
                  {mmss}
                </p>
              </div>
              <p className="text-[12px] leading-relaxed text-fg-2">Pay the exact amount. The order ID is added to the payment note automatically.</p>
            </div>
          </div>

          <div>
            <p className="t-mono text-fg-2">Scan with any UPI app, or pay to</p>
            <div className="mt-1.5 flex items-stretch border border-hair-2">
              <span className="flex min-w-0 flex-1 items-center truncate px-3 font-mono text-[14px]">{UPI_ID}</span>
              <button
                type="button"
                data-cursor="COPY UPI"
                onClick={copyUpi}
                aria-live="polite"
                className={cn("t-mono h-11 w-[104px] shrink-0 border-l border-hair-2 transition-colors", copied ? "bg-accent text-[#050506]" : "hover:bg-fg hover:text-bg")}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>

          <div>
            <p className="field-label">Open in a UPI app</p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {APPS.map((app) => (
                <a
                  key={app.label}
                  href={`${app.scheme}${query}`}
                  aria-disabled={expired}
                  onClick={(e) => {
                    if (expired) {
                      e.preventDefault();
                      setHint("This session has expired. Start a new 05:00 session to continue.");
                      return;
                    }
                    if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
                      e.preventDefault();
                      setHint(`${app.label} opens on your phone. Scan the QR code with ${app.label === "Other UPI" ? "any UPI app" : app.label} to pay ${inr(amount)}.`);
                    }
                  }}
                  className="btn !h-11 !px-2"
                >
                  {app.label}
                </a>
              ))}
            </div>
            {hint ? (
              <p role="status" className="mt-2 text-[12px] leading-snug text-fg-2">
                {hint}
              </p>
            ) : null}
          </div>

          <Field label="Active WhatsApp number — for order updates" htmlFor="co-wa" error={errors.whatsapp}>
            <div className="flex">
              <span className="flex h-11 items-center border border-r-0 border-hair-2 px-3 font-mono text-[14px] text-fg-2">+91</span>
              <input
                id="co-wa"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="10-digit number"
                className="field font-mono tabular-nums"
                aria-invalid={Boolean(errors.whatsapp)}
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, "").slice(0, 10))}
              />
            </div>
          </Field>

          <Field label="12-digit UTR (optional)" htmlFor="co-utr" error={errors.utr} hint="Found in your UPI app under the transaction details. It speeds up verification.">
            <input
              id="co-utr"
              inputMode="numeric"
              autoComplete="off"
              placeholder="e.g. 412345678901"
              className="field font-mono tabular-nums"
              aria-invalid={Boolean(errors.utr)}
              value={utr}
              onChange={(e) => setUtr(e.target.value.replace(/\D/g, "").slice(0, 12))}
            />
          </Field>

          <RefundNote />

          {errors.form ? (
            <p role="alert" className="border border-accent px-3 py-2.5 text-[13px] text-accent">
              {errors.form}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* STEP 3 — receipt */}
      {step === 3 && order ? (
        <div className="space-y-5 p-5">
          <div>
            <p className="t-mono text-fg-2">Payment recorded</p>
            <p className="mt-2 text-[15px] leading-relaxed">
              Thank you, {order.name.split(" ")[0]}. We verify every payment against its UTR and confirm on WhatsApp at +91 {order.whatsapp}.
            </p>
          </div>

          <div className="theme-paper receipt-paper border border-hair-2" id="receipt">
            <div className="flex items-end justify-between gap-4 border-b border-[#0a0a0c] p-5">
              <div>
                <p className="t-mono text-fg-2">Payment receipt</p>
                <p className="mt-1 font-display text-[24px] font-semibold leading-none tracking-[-0.02em]">SS CODE HUB</p>
              </div>
              <p className="t-mono text-right text-fg-2">
                Order ID
                <br />
                <span className="text-fg">{order.reference}</span>
              </p>
            </div>
            <dl className="text-[13px]">
              {(
                [
                  ["Date", `${formatIST(order.createdAt)} IST`],
                  ["Billed to", order.name],
                  ["WhatsApp", `+91 ${order.whatsapp}`],
                  ["Method", `Direct UPI · ${UPI_ID}`],
                  ["Ref / UTR", order.utr ?? "To be shared on WhatsApp"],
                  ["Status", "Awaiting verification"],
                  ["Item", order.description],
                  ["Taxable value", inr(gstSplit(order.amount).base, true)],
                  [gstLabel, inr(gstSplit(order.amount).gst, true)],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-hair px-5 py-2.5">
                  <dt className="t-mono shrink-0 text-fg-2">{k}</dt>
                  <dd className="text-right tabular-nums">{v}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 px-5 py-4">
                <dt className="font-display text-[16px] font-medium">Total</dt>
                <dd className="font-mono text-[22px] tracking-[-0.03em] tabular-nums">{inr(order.amount, true)}</dd>
              </div>
            </dl>
            <p className="border-t border-hair px-5 py-3 text-[12px] leading-relaxed text-fg-2">
              Support: {SUPPORT_EMAIL} · Chhatrapati Sambhajinagar, Maharashtra, India
            </p>
          </div>

          <a
            className="btn w-full"
            target="_blank"
            rel="noreferrer"
            href={waLink(
              `Hi SS Code Hub, I have paid ${inr(order.amount)} for order ${order.reference} (${order.description}).${order.utr ? ` UTR: ${order.utr}.` : " Sharing my payment screenshot."}`,
            )}
          >
            Send confirmation on WhatsApp ↗
          </a>
        </div>
      ) : null}
    </Sheet>
  );
}
