import { faqs as homeFaqs, tiers, type Lab } from "@/lib/content";
import { absolute, ART, SITE, type Faq, type ServicePage } from "@/lib/seo";

type Json = Record<string, unknown>;

/** Server-rendered JSON-LD. `<` is escaped so content can never break out of the script tag. */
export function JsonLd({ data }: { data: Json | Json[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const ORG_ID = `${SITE.url}/#organization`;
export const BUSINESS_ID = `${SITE.url}/#business`;
export const WEBSITE_ID = `${SITE.url}/#website`;

const address = {
  "@type": "PostalAddress",
  addressLocality: SITE.city,
  addressRegion: SITE.region,
  postalCode: SITE.postalCode,
  addressCountry: SITE.country,
};

export function organizationLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: SITE.url,
    logo: absolute("/apple-icon"),
    email: SITE.email,
    telephone: SITE.tel,
    address,
    sameAs: [SITE.instagram, ...SITE.founders.map((f) => f.url)],
    founder: SITE.founders.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.role, sameAs: f.url })),
  };
}

export function websiteLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    url: SITE.url,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function localBusinessLd(): Json {
  const offers = (["web", "app"] as const).flatMap((track) =>
    tiers
      .filter((t) => t.price)
      .map((t) => ({
        "@type": "Offer",
        name: `${t.name} — ${track === "web" ? "Website" : "App"} development`,
        price: String(t.price),
        priceCurrency: "INR",
        description: t.features[track].join(", "),
        url: absolute("/#plans"),
      })),
  );
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: SITE.name,
    alternateName: "SS Code Hub — Web & App Development Company",
    description: SITE.description,
    url: SITE.url,
    image: absolute(ART.hero.src),
    logo: absolute("/apple-icon"),
    email: SITE.email,
    telephone: SITE.tel,
    priceRange: "₹9,999 – ₹39,999",
    address,
    geo: { "@type": "GeoCoordinates", latitude: SITE.lat, longitude: SITE.lng },
    areaServed: [
      { "@type": "City", name: "Chhatrapati Sambhajinagar" },
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Mumbai" },
      { "@type": "Country", name: "India" },
    ],
    parentOrganization: { "@id": ORG_ID },
    knowsAbout: ["Web development", "Flutter app development", "AI and LLM integration", "Business automation", "Technical SEO"],
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Website & app development plans", itemListElement: offers },
    sameAs: [SITE.instagram],
  };
}

export function faqLd(items: Faq[] = homeFaqs.map((f) => ({ q: f.q, a: f.a }))): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absolute(item.path) })),
  };
}

export function serviceLd(service: ServicePage): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.short,
    description: service.metaDescription,
    url: absolute(`/services/${service.slug}`),
    image: absolute(ART[service.art].src),
    provider: { "@id": BUSINESS_ID },
    areaServed: [
      { "@type": "City", name: "Chhatrapati Sambhajinagar" },
      { "@type": "Country", name: "India" },
    ],
    ...(service.priceFrom
      ? { offers: { "@type": "Offer", price: String(service.priceFrom), priceCurrency: "INR", description: "Starting price, one-time, GST inclusive" } }
      : {}),
  };
}

export function workLd(lab: Lab, path: string, image: string): Json[] {
  const base: Json = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: lab.title,
    headline: `${lab.title} — case study`,
    description: lab.detail,
    url: absolute(path),
    image: absolute(image),
    creator: { "@id": ORG_ID },
    keywords: lab.stack.join(", "),
    ...(lab.award ? { award: lab.award } : {}),
  };
  if (lab.id !== "lab-01") return [base];
  return [
    base,
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "DBATU SGPA & CGPA Calculator",
      url: "https://dbatu-sgpa-cgpa.sscodehub.in/",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      creator: { "@id": ORG_ID },
    },
  ];
}
