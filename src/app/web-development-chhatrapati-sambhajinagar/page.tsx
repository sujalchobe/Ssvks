import Image from "next/image";
import Link from "next/link";
import { labs, tiers } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { projectMedia } from "@/lib/project-media";
import { ART, localPage, services, workPath } from "@/lib/seo";
import { inr } from "@/lib/utils";
import { breadcrumbLd, faqLd, JsonLd, localBusinessLd } from "@/components/seo/json-ld";
import { Breadcrumbs, FaqList, ProjectButton } from "@/components/page/parts";

export const metadata = pageMeta({
  title: localPage.metaTitle,
  description: localPage.metaDescription,
  path: localPage.path,
  keywords: [
    "web development company in Chhatrapati Sambhajinagar",
    "website design Aurangabad",
    "app development company Aurangabad",
    "software company Chhatrapati Sambhajinagar",
    "SEO friendly website Maharashtra",
  ],
});

const LOCAL_WORK = ["lab-06", "lab-04", "lab-01"];

export default function LocalPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Chhatrapati Sambhajinagar", path: localPage.path },
  ];
  return (
    <>
      <JsonLd data={[localBusinessLd(), breadcrumbLd(crumbs), faqLd(localPage.faqs)]} />

      <section className="theme-parchment relative overflow-hidden pt-[var(--nav-h)]">
        <div className="shell grid gap-12 pb-20 pt-10 lg:grid-cols-12 lg:items-center lg:pb-28 lg:pt-14">
          <div className="lg:col-span-6">
            <Breadcrumbs items={crumbs} />
            <p className="t-mono mt-10 text-fg-2">Chhatrapati Sambhajinagar · Maharashtra</p>
            <h1 className="t-display t-lg mt-5 max-w-[15ch]">{localPage.h1}</h1>
            <p className="lede mt-7 max-w-[40ch]">{localPage.lede}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ProjectButton />
              <Link href="/#plans" className="btn">
                See plans
              </Link>
            </div>
          </div>
          <figure className="lg:col-span-6">
            <div className="relative aspect-[1248/832] overflow-hidden rounded-[6px]">
              <Image src={ART.hero.src} alt={ART.hero.alt} fill priority sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-[12px] text-fg-2">{ART.hero.credit} — made in the city of Ajanta and Ellora.</figcaption>
          </figure>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <h2 className="t-display t-lg max-w-[18ch]">A local studio with production work to show for it.</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {localPage.sections.map((s, i) => (
              <div key={s.title} className="border-t border-hair-2 pt-6">
                <p className="font-display text-[16px] text-fg-2">0{i + 1}</p>
                <h3 className="mt-3 font-display text-[28px] leading-tight tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-4 text-[16px] leading-[1.7] text-fg-2">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="theme-sage py-24 lg:py-32">
        <div className="shell">
          <p className="t-mono text-fg-2">Services in Chhatrapati Sambhajinagar</p>
          <h2 className="t-display t-lg mt-5">What we build</h2>
          <ul className="mt-12 grid gap-[6px] sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group block overflow-hidden rounded-[6px] bg-[#f1ece2]/70" data-cursor="Explore">
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image src={ART[s.art].src} alt={ART[s.art].alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" style={{ objectPosition: s.artPosition }} />
                  </span>
                  <span className="block p-5">
                    <span className="block font-display text-[22px] leading-tight tracking-[-0.025em]">{s.name}</span>
                    <span className="mt-2 block text-[14px] leading-relaxed text-fg-2">{s.cardBlurb}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <p className="t-mono text-fg-2">Local work</p>
          <h2 className="t-display t-lg mt-5 max-w-[16ch]">Built here, used here.</h2>
          <ul className="mt-12 grid gap-[6px] md:grid-cols-3">
            {LOCAL_WORK.map((id) => {
              const lab = labs.find((l) => l.id === id)!;
              return (
                <li key={id}>
                  <Link href={workPath(id)} className="group block overflow-hidden rounded-[6px] bg-[#ebe5d9]" data-cursor="View case study">
                    <span className="relative block aspect-[16/10] overflow-hidden">
                      <Image src={projectMedia[id].image} alt={`${lab.title} — screenshot`} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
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

      <section className="theme-paper !bg-[#ebe5d9] py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="t-mono text-fg-2">Website pricing</p>
            <h2 className="t-display t-lg mt-5">From {inr(9999)}</h2>
            <p className="t-body mt-5">One-time, GST inclusive, with ₹0 base hosting on Firebase’s edge network.</p>
          </div>
          <ul className="grid gap-[6px] sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {tiers.map((t) => (
              <li key={t.id} className={t.id === "standard" ? "theme-sage rounded-[8px] p-6" : "rounded-[8px] bg-[#f1ece2] p-6"}>
                <p className="font-display text-[24px] tracking-[-0.02em]">{t.name}</p>
                <p className="mt-1 text-[13px] leading-snug text-fg-2">{t.audience}</p>
                <p className="mt-6 font-display text-[28px] tracking-[-0.03em]">{t.price ? inr(t.price) : "Custom"}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="t-mono text-fg-2">FAQ</p>
            <h2 className="t-display t-md mt-5">Working with a Chhatrapati Sambhajinagar studio</h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={localPage.faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
