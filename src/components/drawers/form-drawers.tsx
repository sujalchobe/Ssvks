"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { capabilities, REFUND_POLICY, roles, TALENT_NETWORK } from "@/lib/content";
import { cn, isEmail, isIndianMobile, SUPPORT_EMAIL, waLink } from "@/lib/utils";
import { useUI } from "@/components/chrome/ui-store";
import { NAV_LINKS } from "@/components/chrome/nav";
import { Field } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/sheet";
import { scrollToId } from "@/lib/motion";
import { usePathname } from "next/navigation";

type Status = "idle" | "busy" | "done";
const TIERS = ["Basic", "Standard", "Premium", "Not sure yet"];

function Chips({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label={label}>
      <p className="field-label">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={value === option}
            onClick={() => onChange(option)}
            className={cn("t-mono h-10 border px-3 transition-colors", value === option ? "border-fg bg-fg text-bg" : "border-hair-2 hover:border-fg")}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function FormError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="border border-accent px-3 py-2.5 text-[13px] text-accent">
      {message}
    </p>
  );
}

/* ───────── Start a Project ───────── */
export function ProjectDrawer() {
  const { drawer, close } = useUI();
  const active = drawer?.type === "project" ? drawer : null;

  const [service, setService] = useState(capabilities[0].title);
  const [tier, setTier] = useState("Not sure yet");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState("");

  useEffect(() => {
    if (!active) return;
    if (active.service) setService(active.service);
    if (active.tier) setTier(active.tier);
    setStatus("idle");
    setErrors({});
  }, [active]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const errs: Record<string, string> = {};
    if ((data.name ?? "").trim().length < 2) errs.name = "Enter your name.";
    if (!isEmail((data.email ?? "").trim())) errs.email = "Enter a valid email address.";
    if (data.whatsapp && !isIndianMobile(data.whatsapp)) errs.whatsapp = "Enter a 10-digit number, or leave this blank.";
    if ((data.brief ?? "").trim().length < 20) errs.brief = "A couple of sentences helps us reply with a useful scope.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("busy");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service, tier }),
      });
      const json = (await res.json()) as { reference?: string; error?: string };
      if (!res.ok || !json.reference) throw new Error(json.error ?? "We could not send your brief.");
      setReference(json.reference);
      setStatus("done");
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "We could not send your brief." });
      setStatus("idle");
    }
  }

  return (
    <Sheet
      open={Boolean(active)}
      onClose={close}
      code="BRIEF-01"
      title="Start a project"
      footer={
        status === "done" ? (
          <button type="button" className="btn btn-solid w-full" onClick={close}>
            Done
          </button>
        ) : (
          <button type="submit" form="project-brief" className="btn btn-accent w-full" disabled={status === "busy"}>
            {status === "busy" ? "Sending…" : "Send brief →"}
          </button>
        )
      }
    >
      {status === "done" ? (
        <div className="space-y-6 p-5">
          <p className="t-mono text-fg-2">Brief received</p>
          <p className="t-display t-md">We&rsquo;ll reply with a scope and timeline.</p>
          <dl className="border border-hair text-[14px]">
            <div className="flex justify-between gap-4 border-b border-hair px-4 py-3">
              <dt className="t-mono text-fg-2">Reference</dt>
              <dd className="font-mono">{reference}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-hair px-4 py-3">
              <dt className="t-mono text-fg-2">Discipline</dt>
              <dd>{service}</dd>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <dt className="t-mono text-fg-2">Plan</dt>
              <dd>{tier}</dd>
            </div>
          </dl>
          <p className="t-body">A founder reads every brief. For a faster conversation, continue on WhatsApp and quote your reference.</p>
          <a className="btn w-full" target="_blank" rel="noreferrer" href={waLink(`Hi SS Code Hub, I just sent a project brief (${reference}) for ${service}.`)}>
            Continue on WhatsApp ↗
          </a>
        </div>
      ) : (
        <form id="project-brief" onSubmit={submit} noValidate className="space-y-6 p-5">
          <p className="t-body">Tell us about your project and we will bring it to life. A founder replies to every brief.</p>
          <Chips label="Discipline" options={capabilities.map((c) => c.title)} value={service} onChange={setService} />
          <Chips label="Plan" options={TIERS} value={tier} onChange={setTier} />
          <Field label="Your name" htmlFor="pb-name" error={errors.name}>
            <input id="pb-name" name="name" className="field" autoComplete="name" aria-invalid={Boolean(errors.name)} />
          </Field>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Email" htmlFor="pb-email" error={errors.email}>
              <input id="pb-email" name="email" type="email" className="field" autoComplete="email" aria-invalid={Boolean(errors.email)} />
            </Field>
            <Field label="WhatsApp (optional)" htmlFor="pb-wa" error={errors.whatsapp}>
              <input id="pb-wa" name="whatsapp" type="tel" inputMode="numeric" maxLength={10} className="field font-mono" placeholder="10-digit number" aria-invalid={Boolean(errors.whatsapp)} />
            </Field>
          </div>
          <Field label="Message / requirements" htmlFor="pb-brief" error={errors.brief}>
            <textarea
              id="pb-brief"
              name="brief"
              rows={6}
              className="field"
              placeholder="What are you building, who is it for, and when do you want it live?"
              aria-invalid={Boolean(errors.brief)}
            />
          </Field>
          <FormError message={errors.form ?? ""} />
        </form>
      )}
    </Sheet>
  );
}

/* ───────── Careers application ───────── */
export function ApplyDrawer() {
  const { drawer, close } = useUI();
  const active = drawer?.type === "apply" ? drawer : null;

  const [roleId, setRoleId] = useState(roles[0].id);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!active) return;
    if (active.roleId) setRoleId(active.roleId);
    setStatus("idle");
    setErrors({});
  }, [active]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const errs: Record<string, string> = {};
    if ((data.name ?? "").trim().length < 2) errs.name = "Enter your full name.";
    if (!isEmail((data.email ?? "").trim())) errs.email = "Enter a valid email address.";
    if (!isIndianMobile(data.phone ?? "")) errs.phone = "Enter a 10-digit mobile number.";
    if (data.portfolio && !/^https?:\/\/\S+\.\S+/.test(data.portfolio)) errs.portfolio = "Start the link with http:// or https://";
    if ((data.note ?? "").trim().length < 20) errs.note = "Tell us a little more about yourself.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("busy");
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, roleId }),
      });
      const json = (await res.json()) as { reference?: string; error?: string };
      if (!res.ok || !json.reference) throw new Error(json.error ?? "We could not submit your application.");
      setReference(json.reference);
      setEmail(data.email.trim().toLowerCase());
      setStatus("done");
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "We could not submit your application." });
      setStatus("idle");
    }
  }

  return (
    <Sheet
      open={Boolean(active)}
      onClose={close}
      code="APPLY-01"
      title="Application"
      footer={
        status === "done" ? (
          <button type="button" className="btn btn-solid w-full" onClick={close}>
            Done
          </button>
        ) : (
          <button type="submit" form="apply-form" className="btn btn-accent w-full" disabled={status === "busy"}>
            {status === "busy" ? "Submitting…" : "Submit application →"}
          </button>
        )
      }
    >
      {status === "done" ? (
        <div className="space-y-6 p-5">
          <p className="t-mono text-fg-2">Application received</p>
          <p className="t-display t-md">Thanks — your profile is with the founders.</p>
          <dl className="border border-hair text-[14px]">
            <div className="flex justify-between gap-4 border-b border-hair px-4 py-3">
              <dt className="t-mono text-fg-2">Application ID</dt>
              <dd className="font-mono">{reference}</dd>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <dt className="t-mono text-fg-2">Email</dt>
              <dd className="truncate">{email}</dd>
            </div>
          </dl>
          <p className="t-body">Keep this ID. Use it with your email on the intern portal to check your application status at any time.</p>
          <Link href="/intern" className="btn w-full" onClick={close}>
            Open intern portal →
          </Link>
        </div>
      ) : (
        <form id="apply-form" onSubmit={submit} noValidate className="space-y-6 p-5">
          <Field label="Track" htmlFor="ap-role">
            <select id="ap-role" className="field" value={roleId} onChange={(e) => setRoleId(e.target.value)}>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} — {r.type}
                </option>
              ))}
              <option value={TALENT_NETWORK.id}>{TALENT_NETWORK.title}</option>
            </select>
          </Field>
          <Field label="Full name" htmlFor="ap-name" error={errors.name}>
            <input id="ap-name" name="name" className="field" autoComplete="name" aria-invalid={Boolean(errors.name)} />
          </Field>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Email" htmlFor="ap-email" error={errors.email}>
              <input id="ap-email" name="email" type="email" className="field" autoComplete="email" aria-invalid={Boolean(errors.email)} />
            </Field>
            <Field label="Mobile (+91)" htmlFor="ap-phone" error={errors.phone}>
              <input id="ap-phone" name="phone" type="tel" inputMode="numeric" maxLength={10} className="field font-mono" placeholder="10-digit number" aria-invalid={Boolean(errors.phone)} />
            </Field>
          </div>
          <Field label="Portfolio / GitHub link (optional)" htmlFor="ap-portfolio" error={errors.portfolio}>
            <input id="ap-portfolio" name="portfolio" type="url" className="field" placeholder="https://" aria-invalid={Boolean(errors.portfolio)} />
          </Field>
          <Field label="About you" htmlFor="ap-note" error={errors.note} hint="Skills, what you have shipped, and your weekly availability.">
            <textarea id="ap-note" name="note" rows={5} className="field" aria-invalid={Boolean(errors.note)} />
          </Field>
          <FormError message={errors.form ?? ""} />
        </form>
      )}
    </Sheet>
  );
}

/* ───────── Refund policy ───────── */
export function RefundDrawer() {
  const { drawer, close } = useUI();
  return (
    <Sheet open={drawer?.type === "refund"} onClose={close} code="LEGAL-01" title="Refund policy" size="sm">
      <div className="space-y-6 p-5">
        <p className="t-display t-md">Clear terms, stated once.</p>
        <p className="text-[15px] leading-relaxed">{REFUND_POLICY}</p>
        <ol className="border-t border-hair text-[14px]">
          {[
            ["Within 24 hours of deposit", "50% refund eligible on cancellation."],
            ["After 24 hours", "Dedicated engineering capacity is allocated; the deposit is non-refundable."],
            ["Processing", "5–7 business days, to the original payment source."],
          ].map(([k, v], i) => (
            <li key={k} className="grid grid-cols-[30px_1fr] gap-1 border-b border-hair py-3">
              <span className="t-mono pt-0.5 text-fg-2">0{i + 1}</span>
              <span>
                <span className="block">{k}</span>
                <span className="text-fg-2">{v}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="t-body !text-[13px]">
          Questions about a payment? Write to{" "}
          <a className="sweep text-fg" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </Sheet>
  );
}

/* ───────── Mobile command menu ───────── */
export function MenuDrawer() {
  const { drawer, close, open } = useUI();
  const onHome = usePathname() === "/";

  return (
    <Sheet open={drawer?.type === "menu"} onClose={close} code="NAV" title="Menu">
      <nav aria-label="Mobile" className="flex h-full flex-col">
        <ul className="border-b border-hair">
          {NAV_LINKS.map((link, i) => (
            <li key={link.id} className="border-t border-hair first:border-t-0">
              <Link
                href={`/#${link.id}`}
                onClick={(e) => {
                  close();
                  if (onHome) {
                    e.preventDefault();
                    window.setTimeout(() => scrollToId(link.id), 320);
                  }
                }}
                className="flex items-baseline gap-4 px-5 py-5"
              >
                <span className="t-mono text-fg-2">0{i + 1}</span>
                <span className="font-display text-[clamp(2rem,9vw,3rem)] tracking-[-0.035em]">{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto space-y-2 p-5">
          <button type="button" className="btn btn-accent w-full" onClick={() => open({ type: "project" })}>
            Start a Project →
          </button>
          <button type="button" className="btn w-full" onClick={() => open({ type: "checkout", mode: "advance" })}>
            Pay Advance
          </button>
          <p className="flex items-center gap-2 pt-3 text-[13px] text-fg-2">
            Chhatrapati Sambhajinagar, Maharashtra
          </p>
        </div>
      </nav>
    </Sheet>
  );
}
