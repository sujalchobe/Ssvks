import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { capabilities, labs, tiers } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { projectMedia } from "@/lib/project-media";
import { serviceBySlug, services, workPath } from "@/lib/seo";
import { folioFor } from "@/lib/folios";
import { ServicePlate } from "@/components/folio/service-plate";
import { inr } from "@/lib/utils";
import { breadcrumbLd, faqLd, JsonLd, serviceLd } from "@/components/seo/json-ld";
import { Breadcrumbs, FaqList, ProjectButton } from "@/components/page/parts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, keywords: s.keywords });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const cap = capabilities.find((c) => c.id === s.capabilityId)!;
  const folio = folioFor(s.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/#services" },
    { name: s.name, path: `/services/${s.slug}` },
  ];
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd data={[serviceLd(s), breadcrumbLd(crumbs), faqLd(s.faqs)]} />

      <section className="theme-parchment relative overflow-hidden pt-[var(--nav-h)]">
        <div className="shell grid gap-14 pb-20 pt-10 lg:grid-cols-12 lg:items-center lg:pb-28 lg:pt-14">
          <div className="lg:col-span-6">
            <Breadcrumbs items={crumbs} />
            <p className="t-mono mt-10 text-fg-2">Service · {s.short}</p>
            <h1 className="t-display t-lg mt-5 max-w-[15ch]">{s.h1}</h1>
            <p className="lede mt-7 max-w-[40ch]">{s.lede}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ProjectButton service={s.name} />
              <Link href="/#plans" className="btn">
                See pricing
              </Link>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <ServicePlate id={folio.id} />
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-mono text-fg-2">What you get</p>
            <h2 className="t-display t-lg mt-5">{cap.lede}.</h2>
            <p className="t-body mt-6">{cap.body}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-hair-2">
              {cap.deliverables.map((d, i) => (
                <li key={d} className="flex items-baseline gap-6 border-b border-hair-2 py-5">
                  <span className="font-display text-[15px] tabular-nums text-fg-2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] tracking-[-0.02em]">{d}</span>
                </li>
              ))}
            </ol>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technology">
              {cap.stack.map((t) => (
                <li key={t} className="rounded-full border border-hair-2 px-4 py-2 text-[14px]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="theme-sage py-24 lg:py-28">
        <div className="shell">
          <p className="t-mono text-fg-2">How it fits together</p>
          <h2 className="t-display t-md mt-5 max-w-[22ch]">The architecture behind every {s.short.toLowerCase()} project</h2>
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:flex lg:items-stretch">
            {cap.flow.map((col, i) => (
              <li key={i} className="flex flex-1 flex-col gap-2">
                <span className="t-mono text-fg-2">Step {i + 1}</span>
                {col.map((node) => (
                  <span key={node} className="flex flex-1 items-center rounded-[10px] bg-[#f1ece2]/75 px-5 py-4 font-display text-[19px] leading-tight tracking-[-0.02em]">
                    {node}
                  </span>
                ))}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <p className="t-mono text-fg-2">Why SS Code Hub</p>
          <h2 className="t-display t-lg mt-5 max-w-[16ch]">Custom work, measured by results.</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {s.why.map((w, i) => (
              <div key={w.title} className="border-t border-hair-2 pt-6">
                <p className="font-display text-[16px] text-fg-2">0{i + 1}</p>
                <h3 className="mt-3 font-display text-[28px] leading-tight tracking-[-0.03em]">{w.title}</h3>
                <p className="mt-4 text-[16px] leading-[1.7] text-fg-2">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="theme-paper !bg-[#ebe5d9] py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="t-mono text-fg-2">Pricing</p>
            <h2 className="t-display t-lg mt-5">{s.priceFrom ? `From ${inr(s.priceFrom)}` : "Custom quote"}</h2>
            <p className="t-body mt-5">
              {s.priceFrom
                ? "One-time project fee, GST inclusive. Choose a plan, or reserve capacity first with a custom advance."
                : "AI and automation projects are scoped individually after a discovery call, so you pay for exactly what your business needs."}
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {s.track ? (
              <ul className="grid gap-[6px] sm:grid-cols-3">
                {tiers.map((t) => (
                  <li key={t.id} className={t.id === "standard" ? "theme-sage rounded-[8px] p-6" : "rounded-[8px] bg-[#f1ece2] p-6"}>
                    <p className="font-display text-[24px] tracking-[-0.02em]">{t.name}</p>
                    <p className="mt-1 text-[13px] leading-snug text-fg-2">{t.audience}</p>
                    <p className="mt-6 font-display text-[28px] tracking-[-0.03em]">{t.price ? inr(t.price) : "Custom"}</p>
                    <p className="mt-1 text-[12px] text-fg-2">{t.features[s.track!][0]}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-[8px] bg-[#f1ece2] p-8">
                <p className="font-display text-[26px] tracking-[-0.02em]">Tell us what you want to build.</p>
                <p className="t-body mt-3">We reply with a scope, a timeline and a clear quote.</p>
                <ProjectButton service={s.name} label="Request a quote" className="mt-6" />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="t-mono text-fg-2">Related work</p>
              <h2 className="t-display t-md mt-5">Built with this craft</h2>
            </div>
            <Link href="/#work" className="sweep text-[15px]">
              All work →
            </Link>
          </div>
          <ul className="mt-10 grid gap-[6px] md:grid-cols-3">
            {s.related.map((id) => {
              const lab = labs.find((l) => l.id === id)!;
              const m = projectMedia[id];
              return (
                <li key={id}>
                  <Link href={workPath(id)} className="group block overflow-hidden rounded-[6px] bg-[#ebe5d9]" data-cursor="View case study">
                    <span className="relative block aspect-[16/10] overflow-hidden">
                      <Image src={m.image} alt={`${lab.title} — screenshot`} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                    </span>
                    <span className="block p-5">
                      <span className="t-mono block text-fg-2">{lab.kind}</span>
                      <span className="mt-2 block font-display text-[24px] leading-tight tracking-[-0.03em]">{lab.title}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-hair py-24 lg:py-32">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="t-mono text-fg-2">FAQ</p>
            <h2 className="t-display t-md mt-5">{s.short} questions, answered</h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={s.faqs} />
          </div>
        </div>
      </section>

      <section className="border-t border-hair py-16">
        <div className="shell">
          <p className="t-mono text-fg-2">Other services</p>
          <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="sweep font-display text-[clamp(1.4rem,2.4vw,2.1rem)] tracking-[-0.03em]">
                  {o.name} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
