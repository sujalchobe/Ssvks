import type { Metadata } from "next";
import { SITE } from "./seo";

const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "SS Code Hub — Vision, engineered. Web, app & AI development studio" };

/** Complete per-page metadata: canonical URL, Open Graph and Twitter (page-level objects replace, not merge). */
export function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
  keywords,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  keywords?: string[];
  noindex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: SITE.name, url: path, title: fullTitle, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
