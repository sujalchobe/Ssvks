"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { cn, formatIST, isEmail, SUPPORT_EMAIL } from "@/lib/utils";
import { useUI } from "@/components/chrome/ui-store";
import { Field, Kinetic, Rails } from "@/components/ui/primitives";

type Application = { reference: string; name: string; roleTitle: string; status: string; createdAt: string };

const STAGES = ["Received", "In review", "Shortlisted", "Decision"];
const STAGE_OF: Record<string, number> = { received: 0, reviewing: 1, shortlisted: 2, accepted: 3, closed: 3 };
const COPY: Record<string, string> = {
  received: "Your profile is in the founders' review queue. We reply to every application.",
  reviewing: "A founder is reviewing your profile and work samples.",
  shortlisted: "You're shortlisted. Expect a message about next steps on your registered contact.",
  accepted: "Welcome aboard. Onboarding details are on their way to your email.",
  closed: "This application is closed. You're welcome to apply again for a future track.",
};

export function InternPortal() {
  const { open } = useUI();
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [app, setApp] = useState<Application | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const email = (data.email ?? "").trim();
    const reference = (data.reference ?? "").trim().toUpperCase();
    const errs: Record<string, string> = {};
    if (!isEmail(email)) errs.email = "Enter the email you applied with.";
    if (!/^APP-\d{6}-[A-Z0-9]{4}$/.test(reference)) errs.reference = "Application IDs look like APP-260114-7F3K.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    try {
      const res = await fetch("/api/intern", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, reference }),
      });
      const json = (await res.json()) as { application?: Application; error?: string };
      if (!res.ok || !json.application) throw new Error(json.error ?? "The portal is unavailable right now.");
      setApp(json.application);
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "The portal is unavailable right now." });
    } finally {
      setBusy(false);
    }
  }

  const stage = app ? (STAGE_OF[app.status] ?? 0) : 0;

  return (
    <section data-section="INTERN // PORTAL" className="relative min-h-[100svh] pt-[var(--nav-h)]">
      <Rails />
      <div className="shell relative z-[1] grid gap-12 py-14 lg:grid-cols-12 lg:gap-0 lg:py-24">
        <div className="lg:col-span-6 lg:pr-10">
          <p className="t-mono border-b border-hair pb-3 text-fg-2">
            <span className="text-fg">Portal</span> // Interns &amp; applicants
          </p>
          <Kinetic as="h1" immediate text="Intern portal." className="t-display t-xl mt-10" />
          <p className="t-body mt-8">
            Sign in with the email you applied with and the application ID from your confirmation screen to see where your application stands.
          </p>
          <p className="t-body mt-4">
            Not applied yet?{" "}
            <button type="button" className="sweep text-fg" onClick={() => open({ type: "apply" })}>
              Submit an application
            </button>{" "}
            or{" "}
            <Link href="/#careers" className="sweep text-fg">
              browse open tracks
            </Link>
            .
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          {app ? (
            <div className="border border-hair bg-s1">
              <div className="t-mono flex items-center justify-between border-b border-hair px-5 py-3 text-fg-2">
                <span>
                  <span className="text-fg">{app.reference}</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="beacon" aria-hidden /> Signed in
                </span>
              </div>
              <div className="p-5">
                <p className="t-mono text-fg-2">Applicant</p>
                <p className="mt-1 font-display text-[28px] font-medium leading-none tracking-[-0.03em]">{app.name}</p>
                <p className="mt-2 text-[14px] text-fg-2">{app.roleTitle}</p>

                <ol className="mt-8 grid grid-cols-4" aria-label="Application progress">
                  {STAGES.map((label, i) => (
                    <li key={label} aria-current={i === stage ? "step" : undefined} className="relative pt-4">
                      <span aria-hidden className={cn("absolute inset-x-0 top-0 h-px", i <= stage ? "bg-fg" : "bg-hair-2")} />
                      <span aria-hidden className={cn("absolute left-0 top-[-3px] h-[7px] w-[7px]", i === stage ? "bg-accent" : i < stage ? "bg-fg" : "bg-hair-2")} />
                      <span className={cn("t-mono", i <= stage ? "text-fg" : "text-fg-2")}>{label}</span>
                    </li>
                  ))}
                </ol>

                <p className="mt-6 text-[15px] leading-relaxed">{COPY[app.status] ?? COPY.received}</p>
                <dl className="mt-6 border-t border-hair text-[13px]">
                  <div className="flex justify-between gap-4 border-b border-hair py-2.5">
                    <dt className="t-mono text-fg-2">Submitted</dt>
                    <dd className="tabular-nums">{formatIST(app.createdAt)} IST</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-hair py-2.5">
                    <dt className="t-mono text-fg-2">Support</dt>
                    <dd>
                      <a className="sweep" href={`mailto:${SUPPORT_EMAIL}`}>
                        {SUPPORT_EMAIL}
                      </a>
                    </dd>
                  </div>
                </dl>
                <button type="button" className="btn mt-6 w-full" onClick={() => setApp(null)}>
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-6 border border-hair bg-s1 p-5">
              <p className="t-mono text-fg-2">Sign in</p>
              <Field label="Email" htmlFor="in-email" error={errors.email}>
                <input id="in-email" name="email" type="email" autoComplete="email" className="field" aria-invalid={Boolean(errors.email)} />
              </Field>
              <Field label="Application ID" htmlFor="in-ref" error={errors.reference} hint="Shown after you submit an application.">
                <input id="in-ref" name="reference" autoComplete="off" placeholder="APP-000000-XXXX" className="field font-mono uppercase" aria-invalid={Boolean(errors.reference)} />
              </Field>
              {errors.form ? (
                <p role="alert" className="border border-accent px-3 py-2.5 text-[13px] text-accent">
                  {errors.form}
                </p>
              ) : null}
              <button type="submit" className="btn btn-solid w-full" disabled={busy}>
                {busy ? "Checking…" : "Sign in →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
