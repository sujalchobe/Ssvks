import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { labs } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { projectMedia, TONES, WORK_SERVICES } from "@/lib/project-media";
import { labBySlug, serviceBySlug, workPath, workSlugs } from "@/lib/seo";
import { breadcrumbLd, JsonLd, workLd } from "@/components/seo/json-ld";
import { Breadcrumbs, ProjectButton, ProjectShot } from "@/components/page/parts";
import { SgpaCalculator } from "@/components/work/sgpa-calculator";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.values(workSlugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lab = labBySlug(slug);
  if (!lab) return {};
  return pageMeta({
    title: `${lab.title} — Case Study`,
    description: `${lab.summary} A ${lab.kind.toLowerCase()} case study by SS Code Hub.`,
    path: `/work/${slug}`,
    keywords: [lab.title, lab.kind, ...lab.stack, "case study", "SS Code Hub"],
  });
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const lab = labBySlug(slug);
  if (!lab) notFound();
  const media = projectMedia[lab.id];
  const path = `/work/${slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Showcase Lab", path: "/#work" },
    { name: lab.title, path },
  ];
  const related = WORK_SERVICES[lab.id].map((s) => serviceBySlug(s)!);
  const next = labs[(labs.findIndex((l) => l.id === lab.id) + 1) % labs.length];

  return (
    <>
      <JsonLd data={[...workLd(lab, path, media.image), breadcrumbLd(crumbs)]} />

      <section className="theme-parchment pt-[var(--nav-h)]">
        <div className="shell grid gap-12 pb-20 pt-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pb-28 lg:pt-14">
          <div className="lg:col-span-5">
            <Breadcrumbs items={crumbs} />
            <p className="t-mono mt-10 text-fg-2">{lab.kind} · Case study</p>
            <h1 className="t-display t-lg mt-5">{lab.title}</h1>
            <p className="lede mt-6 max-w-[34ch]">{lab.summary}</p>
            {lab.award ? <p className="mt-6 inline-flex rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-cream">{lab.award}</p> : null}
            <div className="mt-8 flex flex-wrap gap-3">
              {lab.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-solid">
                  {l.label} ↗
                </a>
              ))}
              <ProjectButton label="Start a similar project" service={related[0].name} variant={lab.links.length ? "outline" : "solid"} />
            </div>
          </div>
          <div className="lg:col-span-7">
            <ProjectShot id={lab.id} tone={TONES[lab.id].bg} alt={`${lab.title} — screenshot of the live product`} priority />
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="t-mono text-fg-2">The brief</p>
            <p className="mt-6 font-display text-[clamp(1.5rem,2.3vw,2.1rem)] leading-[1.3] tracking-[-0.02em]">{lab.detail}</p>
            <h2 className="t-display t-md mt-16">How it’s built</h2>
            <ol className="mt-8 border-t border-hair-2">
              {lab.architecture.map((line, i) => {
                const [head, ...rest] = line.split(" — ");
                return (
                  <li key={line} className="grid grid-cols-[40px_1fr] gap-2 border-b border-hair-2 py-6">
                    <span className="font-display text-[16px] text-fg-2">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-[22px] leading-snug tracking-[-0.02em]">{rest.length ? head : line}</h3>
                      {rest.length ? <p className="mt-2 text-[16px] leading-[1.7] text-fg-2">{rest.join(" — ")}</p> : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+32px)]">
              <h2 className="t-mono text-fg-2">Measurable impact</h2>
              <dl className="mt-5 border-t border-hair-2">
                {lab.facts.map((f) => (
                  <div key={f.label} className="border-b border-hair-2 py-5">
                    <dt className="text-[14px] text-fg-2">{f.label}</dt>
                    <dd className="mt-1 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight tracking-[-0.03em]">{f.value}</dd>
                  </div>
                ))}
              </dl>
              {lab.factsNote ? <p className="mt-3 text-[13px] text-fg-2">{lab.factsNote}</p> : null}
              <h2 className="t-mono mt-12 text-fg-2">Stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {lab.stack.map((s) => (
                  <li key={s} className="rounded-full border border-hair-2 px-4 py-2 text-[14px]">
                    {s}
                  </li>
                ))}
              </ul>
              <h2 className="t-mono mt-12 text-fg-2">Services involved</h2>
              <ul className="mt-4 space-y-2">
                {related.map((sv) => (
                  <li key={sv.slug}>
                    <Link href={`/services/${sv.slug}`} className="sweep font-display text-[20px] tracking-[-0.02em]">
                      {sv.name} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {lab.id === "lab-01" ? (
        <section className="theme-sage py-24 lg:py-32">
          <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="t-mono text-fg-2">Live artifact</p>
              <h2 className="t-display t-lg mt-5">Try the calculator.</h2>
              <p className="t-body mt-6">
                Enter an SGPA or CGPA, or build a semester subject by subject. Zero-credit audit courses are excluded automatically, exactly as the
                university formula requires.
              </p>
            </div>
            <div className="lg:col-span-7">
              <SgpaCalculator />
            </div>
          </div>
        </section>
      ) : null}

      {media.secondary ? (
        <section className="pb-24">
          <div className="shell">
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-[8px] border border-hair">
                <Image src={media.secondary} alt="Navsacha Shanidev Temple community portal — screenshot of the live website" fill sizes="(min-width: 1024px) 80vw, 100vw" className="object-cover object-top" />
              </div>
              <figcaption className="mt-3 text-[13px] text-fg-2">Navsacha Shanidev Temple — community portal, Halgara, Latur</figcaption>
            </figure>
          </div>
        </section>
      ) : null}

      <section className="border-t border-hair">
        <div className="shell py-16 lg:py-20">
          <Link href={workPath(next.id)} className="group flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" data-cursor="Next case study">
            <span>
              <span className="t-mono block text-fg-2">Next case study</span>
              <span className="mt-3 block font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-none tracking-[-0.04em] decoration-1 underline-offset-8 group-hover:underline">{next.title}</span>
            </span>
            <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink text-[22px] text-cream transition-transform duration-500 group-hover:rotate-45">
              ↗
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
