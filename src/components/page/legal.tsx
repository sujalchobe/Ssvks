import type { LegalDoc } from "@/lib/seo";
import { breadcrumbLd, JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "./parts";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: doc.title, path: doc.path },
  ];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <section className="theme-parchment pt-[var(--nav-h)]">
        <div className="shell pb-16 pt-10 lg:pb-20 lg:pt-14">
          <Breadcrumbs items={crumbs} />
          <h1 className="t-display t-xl mt-10">{doc.title}</h1>
          <p className="lede mt-6 max-w-[42ch]">{doc.description}</p>
          <p className="mt-6 text-[14px] text-fg-2">Last updated: {doc.updated}</p>
        </div>
      </section>
      <article className="shell prose-legal pb-24 pt-6 lg:pb-32">
        {doc.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.bullets ? (
              <ul>
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </article>
    </>
  );
}
