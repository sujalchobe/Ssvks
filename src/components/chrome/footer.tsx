"use client";

import Link from "next/link";
import { labs } from "@/lib/content";
import { legalDocs, localPage, services, SITE, workPath } from "@/lib/seo";
import { waLink } from "@/lib/utils";
import { useUI } from "./ui-store";

const link = "sweep text-[15px] text-fg-2 transition-colors hover:text-fg";

export function Footer() {
  const { open } = useUI();
  return (
    <footer data-section="FOOTER" className="theme-teal relative overflow-hidden">
      <div className="shell pt-24 lg:pt-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="t-display t-lg max-w-[13ch] lg:col-span-8">Have a vision? Let’s engineer it.</h2>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <button type="button" className="btn btn-solid" onClick={() => open({ type: "project" })}>
              Start a project
            </button>
            <a
              className="btn"
              href={waLink("Hey SS Code Hub, I visited your website and would like to know more about your services.")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-hair pt-12 md:grid-cols-12">
          <nav aria-label="Services" className="md:col-span-3">
            <h3 className="t-mono text-fg-2">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link className={link} href={`/services/${s.slug}`}>
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link className={link} href={localPage.path}>
                  Web development in Chhatrapati Sambhajinagar
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Showcase Lab" className="md:col-span-3">
            <h3 className="t-mono text-fg-2">Showcase Lab</h3>
            <ul className="mt-5 space-y-3">
              {labs.map((lab) => (
                <li key={lab.id}>
                  <Link className={link} href={workPath(lab.id)}>
                    {lab.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Studio" className="md:col-span-2">
            <h3 className="t-mono text-fg-2">Studio</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link className={link} href="/#studio">
                  About
                </Link>
              </li>
              <li>
                <Link className={link} href="/#plans">
                  Plans
                </Link>
              </li>
              <li>
                <Link className={link} href="/#careers">
                  Careers
                </Link>
              </li>
              <li>
                <Link className={link} href="/intern">
                  Intern login
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Legal" className="md:col-span-2">
            <h3 className="t-mono text-fg-2">Legal / Refunds</h3>
            <ul className="mt-5 space-y-3">
              {Object.values(legalDocs).map((d) => (
                <li key={d.path}>
                  <Link className={link} href={d.path}>
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 md:col-span-2">
            <h3 className="t-mono text-fg-2">Support</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a className={`${link} !text-fg`} href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </li>
              <li>
                <a className={link} href={`tel:${SITE.tel}`}>
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a className={link} href={SITE.instagram} target="_blank" rel="noreferrer">
                  Instagram ↗
                </a>
              </li>
            </ul>
            <address className="mt-6 text-[14px] not-italic leading-relaxed text-fg-2">Chhatrapati Sambhajinagar, Maharashtra, India {SITE.postalCode}</address>
          </div>
        </div>
      </div>

      <div aria-hidden className="shell mt-16 select-none">
        <svg viewBox="0 0 1000 150" className="block w-full" role="presentation">
          <text
            x="0"
            y="126"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontSize="172"
            fill="currentColor"
            style={{ fontFamily: "var(--font-serif4), Georgia, serif", letterSpacing: "-0.04em" }}
          >
            SS Code Hub
          </text>
        </svg>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-hair py-6 text-[13px] text-fg-2 md:flex-row md:items-center md:justify-between">
        <span>© 2026 SS Code Hub. All Rights Reserved.</span>
        <span>Founded by Swapnil Shinde &amp; Rushikesh Gavhane · Paintings: Cleveland Museum of Art Open Access (CC0)</span>
      </div>
    </footer>
  );
}
