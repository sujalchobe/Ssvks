import { labs, type Lab, type PlanTrack } from "./content";
import { folioCredit, folios, type FolioId } from "./folios";

/* ───────── Site identity ───────── */
export const SITE = {
  url: "https://sscodehub.in",
  name: "SS Code Hub",
  tagline: "Vision, engineered.",
  description:
    "Custom websites, Flutter apps and AI systems from Chhatrapati Sambhajinagar (Aurangabad). Sub-second loads, ₹0 base hosting, plans from ₹9,999.",
  email: "support@sscodehub.in",
  phone: "+91 75071 56183",
  tel: "+917507156183",
  city: "Chhatrapati Sambhajinagar",
  formerly: "Aurangabad",
  region: "Maharashtra",
  postalCode: "431001",
  country: "IN",
  lat: 19.8762,
  lng: 75.3433,
  instagram: "https://instagram.com/sscodehub",
  founders: [
    { name: "Swapnil Shinde", role: "Founder, Lead Developer & CEO", url: "https://linkedin.com/in/swapnilshinde44" },
    { name: "Rushikesh Gavhane", role: "Co-Founder & CFO", url: "https://linkedin.com/in/rushikeshg2875" },
  ],
} as const;

export const absolute = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

/* ───────── Artwork: original hero and studio collages from CC0 museum reproductions ───────── */
export type Art = { src: string; alt: string; credit: string };
function studioArt(id: FolioId): Art {
  const f = folios.find((p) => p.id === id)!;
  return { src: f.art, alt: f.alt, credit: folioCredit(f) };
}
export const ART = {
  hero: {
    src: "/art/hero.webp",
    alt: "A Deccani miniature–style painting of a noblewoman typing on a laptop, digital dust drifting from the screen",
    credit: "Original artwork for SS Code Hub, in the Deccani miniature tradition",
  },
  web: studioArt("web"),
  apps: studioArt("apps"),
  ai: studioArt("ai"),
  automation: studioArt("automation"),
  musicians: {
    src: "/art/folios/automation-edition.webp",
    alt: "Deccan court painting of a ruler and visiting nobles",
    credit: "A Ruler Presents a Document to Visiting Nobles · Deccan, c. 1700–1720 · Cleveland Museum of Art (CC0)",
  },
  prince: {
    src: "/art/prince.webp",
    alt: "Painting of a prince holding a sprig of flowers",
    credit: "A prince holding a sprig of flowers · c. 1580–90 · Cleveland Museum of Art (CC0)",
  },
} satisfies Record<string, Art>;
export type ArtKey = keyof typeof ART;

/* ───────── Work (case-study pages) ───────── */
export const workSlugs: Record<string, string> = {
  "lab-01": "dbatu-sgpa-cgpa-calculator",
  "lab-02": "alpha-ai-assistant",
  "lab-03": "hotel-pro",
  "lab-04": "tech-vortex-2k26",
  "lab-05": "code-quest-arena",
  "lab-06": "smiley-bakers-navsacha-shanidev",
};
export const workPath = (id: string) => `/work/${workSlugs[id]}`;
export function labBySlug(slug: string): Lab | undefined {
  const id = Object.keys(workSlugs).find((k) => workSlugs[k] === slug);
  return labs.find((l) => l.id === id);
}

/* ───────── Services (landing pages) ───────── */
export type Faq = { q: string; a: string };
export type ServicePage = {
  slug: string;
  capabilityId: string;
  name: string;
  short: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  lede: string;
  cardLabel: string;
  cardTitle: [string, string];
  cardBlurb: string;
  art: ArtKey;
  artPosition: string;
  why: { title: string; body: string }[];
  priceFrom: number | null;
  track: PlanTrack | null;
  related: string[];
  faqs: Faq[];
};

export const services: ServicePage[] = [
  {
    slug: "web-development",
    capabilityId: "web",
    name: "Custom Web Engineering",
    short: "Web development",
    h1: "Custom website development in Chhatrapati Sambhajinagar",
    metaTitle: "Website Development Company in Chhatrapati Sambhajinagar",
    metaDescription:
      "Hand-coded websites that load in under a second. React and Firebase edge hosting, JSON-LD SEO, Razorpay & UPI payments and Google sign-in. Plans from ₹9,999.",
    keywords: [
      "website development company in Chhatrapati Sambhajinagar",
      "web design Aurangabad",
      "custom website development Maharashtra",
      "React website developer India",
      "SEO friendly website development",
    ],
    lede: "Websites written from a blank file—no themes, no page builders, no plugin stack to patch. They load in under a second, rank on search and are ready to take payments.",
    cardLabel: "Custom web engineering",
    cardTitle: ["Websites that", "load instantly"],
    cardBlurb: "Hand-written front ends on a serverless edge, with schema SEO, payments and sign-in wired in from the first commit.",
    art: "web",
    artPosition: "50% 50%",
    why: [
      {
        title: "Sub-second by design",
        body: "Static assets served from Firebase Hosting’s global CDN, compressed images, deferred scripts and lazy loading—tuned against Google PageSpeed Insights before launch.",
      },
      {
        title: "Found on Google and AI search",
        body: "Semantic HTML and JSON-LD schema such as ProfessionalService and FAQPage help search engines and AI assistants understand exactly what your business offers.",
      },
      {
        title: "Ready for business",
        body: "Contact and inquiry forms, WhatsApp and maps, Razorpay and UPI payments, Google sign-in and an admin dashboard so you can manage content yourself.",
      },
    ],
    priceFrom: 9999,
    track: "web",
    related: ["lab-06", "lab-04", "lab-03"],
    faqs: [
      {
        q: "How much does a website cost?",
        a: "Basic is ₹9,999 for a 1–5 page website. Standard is ₹24,999 for up to 10 pages with an admin dashboard, inquiry forms, WhatsApp and map integration and SEO optimisation. Premium is ₹39,999 for a fully custom build with an advanced admin panel, authentication and a Firebase backend. All prices are one-time and GST inclusive.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most websites go from discovery to live deployment in 5–10 days. Fully custom platforms are scoped individually after a discovery call.",
      },
      {
        q: "Do I need to pay monthly hosting?",
        a: "Our websites deploy as static assets on Firebase Hosting’s CDN, so base hosting is ₹0 for typical traffic. Premium web builds include one year of hosting setup and a .IN domain.",
      },
      {
        q: "Can my website accept online payments?",
        a: "Yes. Premium builds include Razorpay and UPI payment integration, along with authentication and an advanced admin panel.",
      },
    ],
  },
  {
    slug: "flutter-app-development",
    capabilityId: "flutter",
    name: "Flutter Mobile Apps",
    short: "App development",
    h1: "Flutter app development for Android and iOS",
    metaTitle: "Flutter App Development Company in Chhatrapati Sambhajinagar",
    metaDescription:
      "Android and iOS apps from a single Flutter codebase, with Cloud Firestore, Razorpay UPI (GPay, PhonePe, Paytm) and Play Store & App Store publishing. Plans from ₹9,999.",
    keywords: [
      "Flutter app development company",
      "mobile app development Chhatrapati Sambhajinagar",
      "Android app developer Aurangabad",
      "iOS app development Maharashtra",
      "UPI payment app development",
    ],
    lede: "One Dart codebase, compiled to native Android and iOS. Real-time data with Cloud Firestore, UPI payments through Razorpay, and the whole journey to the Play Store and App Store handled for you.",
    cardLabel: "Flutter mobile apps",
    cardTitle: ["An app in", "every hand"],
    cardBlurb: "Single-codebase Android and iOS apps with Cloud Firestore, UPI payments and full store publishing.",
    art: "apps",
    artPosition: "50% 50%",
    why: [
      {
        title: "One codebase, two platforms",
        body: "Flutter compiles a single Dart codebase to native Android and iOS, so features ship to both platforms together and stay consistent.",
      },
      {
        title: "Payments people already use",
        body: "Razorpay UPI with GPay, PhonePe and Paytm built in, plus push notifications that bring customers back.",
      },
      {
        title: "Launched, not just built",
        body: "We prepare builds, listings and submissions, and manage the Play Store and App Store release lifecycle with you.",
      },
    ],
    priceFrom: 9999,
    track: "app",
    related: ["lab-05", "lab-01", "lab-02"],
    faqs: [
      {
        q: "Do you build apps for both Android and iOS?",
        a: "Yes. We build with Flutter, which compiles one codebase to native Android and iOS apps.",
      },
      {
        q: "How much does an app cost?",
        a: "Basic is ₹9,999 for a single-screen app. Standard is ₹24,999 for up to 10 screens with an admin dashboard, Firebase and store publishing. Premium is ₹39,999 and adds authentication, offline mode, payments and push notifications.",
      },
      {
        q: "Will you publish the app to the Play Store and App Store?",
        a: "Store publishing is included from the Standard plan up. Developer account fees are charged directly by Google and Apple.",
      },
      {
        q: "Can my app take UPI payments?",
        a: "Yes. We integrate Razorpay so customers can pay with UPI apps such as GPay, PhonePe and Paytm.",
      },
    ],
  },
  {
    slug: "ai-development",
    capabilityId: "ai",
    name: "AI & LLM Systems",
    short: "AI development",
    h1: "AI and LLM development for real business workflows",
    metaTitle: "AI & LLM Development — Assistants, Agents & Document AI",
    metaDescription:
      "Custom AI assistants, streaming agents and document parsing built on OpenAI GPT, Google Gemini and Claude—integrated into your website, app or internal tools.",
    keywords: [
      "AI development company India",
      "LLM integration services",
      "AI chatbot development Chhatrapati Sambhajinagar",
      "document parsing AI",
      "Gemini API developer",
    ],
    lede: "Assistants and agents that read your documents, answer your customers and take action—orchestrated across OpenAI GPT, Google Gemini and Claude, and built into the products you already run.",
    cardLabel: "AI & LLM systems",
    cardTitle: ["Many models,", "one mind"],
    cardBlurb: "Model orchestration, vision and document parsing, and low-latency streaming agents.",
    art: "ai",
    artPosition: "50% 50%",
    why: [
      {
        title: "The right model for each task",
        body: "We route work across OpenAI GPT, Google Gemini and Claude based on what each does best, instead of forcing one model to do everything.",
      },
      {
        title: "Reads what you already have",
        body: "Vision and document parsing for receipts, resumes and forms turns paperwork into structured, usable data.",
      },
      {
        title: "Fast enough to feel natural",
        body: "Streaming responses appear as they are generated, so assistants feel responsive instead of stuck.",
      },
    ],
    priceFrom: null,
    track: null,
    related: ["lab-02", "lab-05"],
    faqs: [
      {
        q: "Which AI models do you work with?",
        a: "We orchestrate OpenAI GPT, Google Gemini and Claude, choosing the model that fits each task.",
      },
      {
        q: "Can AI read our receipts, resumes or forms?",
        a: "Yes. We build vision and document parsing pipelines that extract structured data from receipts, resumes and forms.",
      },
      {
        q: "Can you add an assistant to our existing website or app?",
        a: "Yes. Assistants and streaming agents are integrated into the products you already run. Our Alpha AI Assistant won 3rd prize at IGNITE EXPO 2K26.",
      },
      {
        q: "How is AI work priced?",
        a: "AI projects are scoped individually after a discovery call, so you receive a custom quote for exactly what you need.",
      },
    ],
  },
  {
    slug: "business-automation",
    capabilityId: "automation",
    name: "Business Automation",
    short: "Automation",
    h1: "Business automation, admin panels and WhatsApp workflows",
    metaTitle: "Business Automation, Admin Panels & WhatsApp Workflows",
    metaDescription:
      "Custom admin panels, order management portals, WhatsApp workflows and internal SaaS tools—built around how your team already works.",
    keywords: [
      "business automation software India",
      "custom admin panel development",
      "order management system development",
      "WhatsApp automation for business",
      "internal tools development",
    ],
    lede: "Custom admin panels, order portals and WhatsApp workflows that take the spreadsheets and follow-up calls out of everyday operations.",
    cardLabel: "Business automation",
    cardTitle: ["Less paperwork,", "more business"],
    cardBlurb: "Admin panels, order management portals, WhatsApp workflows and internal SaaS tools.",
    art: "automation",
    artPosition: "50% 50%",
    why: [
      {
        title: "Built around your process",
        body: "We map how orders, inquiries and approvals move through your team today, then automate the steps that slow it down.",
      },
      {
        title: "Updates where people already are",
        body: "WhatsApp workflows keep customers and staff informed the moment something changes—no new app for anyone to learn.",
      },
      {
        title: "One place to run it",
        body: "A custom admin panel with the views your team actually needs for orders, inquiries, customers and content.",
      },
    ],
    priceFrom: null,
    track: null,
    related: ["lab-03", "lab-05"],
    faqs: [
      {
        q: "What can you automate?",
        a: "Custom admin panels, order management portals, WhatsApp workflows and internal SaaS tools for day-to-day operations.",
      },
      {
        q: "Can new orders and inquiries notify us on WhatsApp?",
        a: "Yes. WhatsApp workflows can notify your team and update customers automatically as an order or inquiry progresses.",
      },
      {
        q: "Do we have to replace the tools we already use?",
        a: "No. We design around how your team already works and automate the slow, repetitive steps.",
      },
      {
        q: "How is automation priced?",
        a: "Automation projects are scoped after a discovery call and priced as a custom quote.",
      },
    ],
  },
];
export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const servicePath = (slug: string) => `/services/${slug}`;

/* ───────── Local landing page (preserves the original sscodehub.in URL) ───────── */
export const localPage = {
  path: "/web-development-chhatrapati-sambhajinagar",
  metaTitle: "Web & App Development Company in Chhatrapati Sambhajinagar (Aurangabad)",
  metaDescription:
    "SS Code Hub is a web, Flutter app and AI development studio in Chhatrapati Sambhajinagar, Maharashtra. Custom websites from ₹9,999, sub-second loads and ₹0 base hosting.",
  h1: "Web & app development company in Chhatrapati Sambhajinagar",
  lede: "A founder-led studio building custom websites, Flutter apps and AI tools for businesses, colleges and creators across Chhatrapati Sambhajinagar (formerly Aurangabad), Maharashtra—and beyond.",
  sections: [
    {
      title: "Built for local businesses",
      body: "From Smiley Bakers’ cake storefront to the Navsacha Shanidev temple portal in Halgara, Latur, we build websites that load fast on everyday phones and bring customers straight to WhatsApp, calls and maps.",
    },
    {
      title: "Trusted by colleges and students",
      body: "We engineered the Tech Vortex 2K26 portal for the CSMSS Electronics VLSI Department, and our DBATU SGPA & CGPA calculator serves students of CSMSS, JNEC, DIEMS, MIT and MGM.",
    },
    {
      title: "Working well beyond the city",
      body: "Projects run online, with live preview links and updates on WhatsApp, so we work just as closely with clients in Pune, Mumbai and across India.",
    },
  ],
  faqs: [
    {
      q: "Where is SS Code Hub based?",
      a: "SS Code Hub is based in Chhatrapati Sambhajinagar (formerly Aurangabad), Maharashtra 431001, India.",
    },
    {
      q: "How much does a website cost in Chhatrapati Sambhajinagar?",
      a: "Our website plans start at ₹9,999 for a 1–5 page site. Standard is ₹24,999 with an admin dashboard and SEO optimisation, and Premium is ₹39,999. All prices are one-time and GST inclusive.",
    },
    {
      q: "Do you work with businesses outside Chhatrapati Sambhajinagar?",
      a: "Yes. We work with clients in Pune, Mumbai and across India, sharing live preview links and updates on WhatsApp throughout the project.",
    },
    {
      q: "Which local projects have you built?",
      a: "Smiley Bakers’ storefront, the Navsacha Shanidev temple portal, the Tech Vortex 2K26 event portal for CSMSS’s VLSI department and the DBATU SGPA & CGPA calculator used by engineering students across the city.",
    },
  ] satisfies Faq[],
};

/* ───────── Legal (ported from sscodehub.in) ───────── */
export type LegalSection = { title: string; paragraphs?: string[]; bullets?: string[] };
export type LegalDoc = { path: string; title: string; description: string; updated: string; sections: LegalSection[] };

export const legalDocs: Record<"privacy" | "terms" | "refund", LegalDoc> = {
  privacy: {
    path: "/privacy",
    title: "Privacy Policy",
    description: "How SS Code Hub collects, processes and protects personal data under India’s Digital Personal Data Protection Act, 2023.",
    updated: "January 15, 2026",
    sections: [
      {
        title: "1. Notice and Consent",
        paragraphs: [
          "In compliance with the Digital Personal Data Protection (DPDP) Act, 2023, this Privacy Policy outlines how SS Code Hub (“Data Fiduciary”) collects, processes, and protects your personal data. By engaging our services, submitting our Client Onboarding Form, or providing Authorization Letters, you provide explicit, clear, and affirmative consent to the processing of your personal data as described herein.",
        ],
      },
      {
        title: "2. Types of Personal Data Collected",
        paragraphs: ["We collect only the personal data necessary for our services (Data Minimization):"],
        bullets: [
          "Personal & Business Identifiers: Full Name, Business/Company Name, Phone Number, Email Address, and Business Address.",
          "Project Data: Target customers, business descriptions, and website requirements.",
          "Financial Data: Banking/payment details (Account Name, Bank Name, Account Number, IFSC, UPI ID) provided voluntarily via the Client Authorization Letter for integration into your website, and payment information for processing project costs.",
        ],
      },
      {
        title: "3. Purpose of Processing Data",
        paragraphs: ["Your data is processed strictly for the following legitimate purposes:"],
        bullets: [
          "To deliver web development, hosting, and technical implementation services.",
          "To integrate your authorized banking/payment details into your website for your business operations.",
          "To communicate updates, process invoices, and maintain business relations.",
        ],
      },
      {
        title: "4. Data Protection & Security",
        paragraphs: [
          "We implement reasonable security safeguards to prevent personal data breaches. Your data is stored securely using enterprise-grade infrastructure (such as Google Firebase). We do not retain personal data beyond the period necessary to fulfill the specified purpose unless required by law.",
        ],
      },
      {
        title: "5. Third-Party Sharing",
        paragraphs: [
          "We do not sell your personal data. We may share necessary data with third-party processors (e.g., payment gateways like Razorpay, hosting providers) solely for fulfilling our service obligations. These processors are bound by confidentiality and data protection obligations.",
        ],
      },
      {
        title: "6. Rights of the Data Principal (Your Rights)",
        paragraphs: ["Under the DPDP Act, you possess the following rights regarding your personal data:"],
        bullets: [
          "Right to Information: Request a summary of the personal data being processed and the underlying processing activities.",
          "Right to Correction & Erasure: Request the correction of inaccurate data or the deletion of your data when it is no longer required for the original purpose.",
          "Right to Withdraw Consent: You may withdraw your consent at any time, subject to legal and contractual obligations (which may affect our ability to provide services).",
          "Right to Nominate: Nominate an individual to exercise your rights in the event of death or incapacity.",
        ],
      },
      {
        title: "7. Grievance Redressal",
        paragraphs: [
          "If you have any questions, concerns, or wish to exercise your rights regarding your personal data, please contact our Grievance Officer/Support Team at sscodehubsuport@gmail.com.",
          "We are committed to resolving your grievances in a timely manner as mandated by the DPDP Act.",
        ],
      },
    ],
  },
  terms: {
    path: "/terms",
    title: "Terms & Conditions",
    description: "The terms that govern projects with SS Code Hub: scope, revisions, timelines, payments, ownership and support.",
    updated: "January 15, 2026",
    sections: [
      {
        title: "1. Acceptance of Terms & Scope of Work",
        paragraphs: [
          "By engaging SS Code Hub and signing our Client Onboarding Form, you agree to these terms. The features, pages, and design finalized at the beginning of the project constitute the final Scope of Work. Any features or changes outside this agreed scope will be charged separately.",
        ],
      },
      {
        title: "2. Design & Modification Policy",
        paragraphs: [
          "A maximum of two (2) revisions per section is allowed during the design phase. Any additional changes or revisions beyond this limit will incur extra charges.",
        ],
      },
      {
        title: "3. Client Responsibilities & Timelines",
        paragraphs: [
          "The client must provide all necessary content (text, images, logos, brand colors) on time. The project timeline is dependent on client responsiveness. Delayed feedback or failure to provide content will result in delayed delivery.",
        ],
      },
      {
        title: "4. Payment & Cancellation Terms",
        bullets: [
          "Advance Payment: A 50% advance payment is required to start the project. This advance payment is non-refundable in the event of delays or cancellation from the client’s side.",
          "Final Payment: The remaining 50% must be paid before final delivery. No website deployment or handover will be done without full payment.",
        ],
      },
      {
        title: "5. Ownership",
        paragraphs: [
          "Full ownership of the website, custom code, and designs will be transferred to the client only after complete payment has been received by SS Code Hub.",
        ],
      },
      {
        title: "6. Support & Maintenance",
        paragraphs: [
          "Basic support will be provided for a maximum of one (1) month after project delivery. Any further maintenance, updates, or support will be chargeable under a separate agreement.",
        ],
      },
      {
        title: "7. Financial Transactions & Liability (Authorization)",
        paragraphs: [
          "If the client voluntarily provides banking or payment details (UPI, Bank Account, etc.) to be integrated or displayed on the website via a Client Authorization Letter:",
        ],
        bullets: [
          "SS Code Hub is responsible strictly for website development and technical implementation.",
          "SS Code Hub shall not be responsible for any financial transactions, disputes, fraud, or payment-related issues occurring through the website.",
          "The client takes full responsibility for all transactions and indemnifies SS Code Hub from any legal liability related to the use or display of these payment details.",
        ],
      },
      {
        title: "8. Communication Policy",
        paragraphs: [
          "All project requests, feedback, and approvals must be provided in written form (e.g., WhatsApp, Email, or official onboarding forms). Verbal instructions will not be considered valid or actionable.",
        ],
      },
      {
        title: "9. Contact Information",
        paragraphs: ["For any legal inquiries regarding these terms, please contact us at sscodehubsuport@gmail.com."],
      },
    ],
  },
  refund: {
    path: "/refund-policy",
    title: "Refund Policy",
    description: "SS Code Hub’s refund policy for project deposits: eligibility window, non-refundable allocations and processing time.",
    updated: "January 15, 2026",
    sections: [
      {
        title: "Within 24 hours of deposit",
        paragraphs: ["We offer a 50% refund if the project is cancelled within 24 hours of the deposit."],
      },
      {
        title: "After 24 hours",
        paragraphs: [
          "Post that, since dedicated engineering capacity has been allocated to your project, the deposit is non-refundable.",
        ],
      },
      {
        title: "Processing",
        paragraphs: [
          "All eligible refunds are processed within 5–7 business days to the original payment source. For questions about a payment, write to support@sscodehub.in.",
        ],
      },
    ],
  },
};
