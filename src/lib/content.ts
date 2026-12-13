/* ─────────────────────────────────────────────────────────────
   SS CODE HUB — content layer.
   Sourced from sscodehub.in (home, about, careers, breakdown and
   case-study pages) and the studio brief. No invented metrics.
   ───────────────────────────────────────────────────────────── */

export const STUDIO = {
  name: "SS Code Hub",
  city: "Chhatrapati Sambhajinagar, Maharashtra, India",
  pin: "431001",
  lat: "19.8762° N",
  lng: "75.3433° E",
  phone: "+91 75071 56183",
  tel: "+917507156183",
  instagram: "https://instagram.com/sscodehub",
  site: "https://sscodehub.in",
};

/* ───────── 3D monolith layers ───────── */
export const LAYERS = [
  { code: "01", key: "UI", name: "Interface & Motion Surface", tech: "React · Flutter · Motion" },
  { code: "02", key: "EDGE", name: "Firebase Edge & Cloud Mesh", tech: "CDN · Firestore · Auth" },
  { code: "03", key: "AI", name: "AI / LLM Inference Core", tech: "GPT · Gemini · Claude" },
] as const;

/* ───────── Capabilities ───────── */
export type Capability = {
  id: string;
  code: string;
  short: string;
  title: string;
  lede: string;
  body: string;
  stack: string[];
  deliverables: string[];
  flow: string[][];
  layers: number[];
};

export const capabilities: Capability[] = [
  {
    id: "web",
    code: "01",
    short: "WEB_ENG",
    title: "Custom Web Engineering",
    lede: "Hand-written front ends on a serverless edge",
    body: "Every interface starts from a blank file — no themes, no page builders, no plugin stack to patch. Pages ship as static assets on Firebase's edge CDN, with schema markup, payments and sign-in wired in from the first commit.",
    stack: ["HTML5", "CSS3", "JavaScript", "React", "Firebase Edge CDN", "Schema: ProfessionalService", "Schema: FAQPage", "Razorpay", "Google OAuth"],
    deliverables: ["Bespoke UI/UX flows", "Responsive build for every breakpoint", "JSON-LD schema SEO", "Razorpay & UPI gateway", "Google OAuth sign-in", "Edge deployment with SSL"],
    flow: [["Browser"], ["Firebase Edge CDN"], ["Static bundle", "JSON-LD schema"], ["Razorpay", "Google OAuth"]],
    layers: [0, 1],
  },
  {
    id: "flutter",
    code: "02",
    short: "FLUTTER",
    title: "Flutter Mobile Apps",
    lede: "One codebase, Android and iOS",
    body: "A single Dart codebase compiled to native Android and iOS. Cloud Firestore keeps data in sync, Razorpay handles UPI through GPay, PhonePe and Paytm, and we manage the full Play Store and App Store publishing lifecycle.",
    stack: ["Flutter", "Dart", "Cloud Firestore", "Razorpay UPI", "GPay", "PhonePe", "Paytm", "Play Store", "App Store"],
    deliverables: ["Single-codebase Android & iOS build", "Cloud Firestore data layer", "UPI payments via Razorpay", "Play Store & App Store submission", "Release lifecycle management"],
    flow: [["Flutter codebase"], ["Android build", "iOS build"], ["Cloud Firestore", "Razorpay UPI"], ["Play Store", "App Store"]],
    layers: [0, 1],
  },
  {
    id: "ai",
    code: "03",
    short: "AI_LLM",
    title: "AI & LLM Systems",
    lede: "Orchestrated models, streaming agents",
    body: "Orchestration across OpenAI GPT, Google Gemini and Claude — routed per task. Vision and document parsing for receipts, resumes and forms, delivered through low-latency streaming agents inside the product you already run.",
    stack: ["OpenAI GPT", "Google Gemini", "Claude", "Vision parsing", "Document parsing", "Streaming agents", "Python"],
    deliverables: ["Multi-model orchestration layer", "Receipt, resume & form parsing", "Low-latency streaming agents", "Integration with your existing product"],
    flow: [["Text · voice · document"], ["Vision / document parser"], ["Orchestrator"], ["OpenAI GPT", "Google Gemini", "Claude"], ["Streamed response"]],
    layers: [2],
  },
  {
    id: "automation",
    code: "04",
    short: "AUTOMATION",
    title: "Business Automation",
    lede: "Admin panels, portals, WhatsApp workflows",
    body: "Custom admin panels, order management portals, WhatsApp workflows and internal SaaS tools — shaped around how your team already works, so day-to-day operations stop depending on spreadsheets and follow-up calls.",
    stack: ["Custom admin panels", "Order management portals", "WhatsApp workflows", "Internal SaaS tools", "Firebase"],
    deliverables: ["Custom admin panel", "Order management portal", "WhatsApp workflow automation", "Internal SaaS tooling"],
    flow: [["Order / inquiry"], ["Admin panel"], ["WhatsApp workflow"], ["Customer update"]],
    layers: [1, 2],
  },
];

/* ───────── Showcase Lab ───────── */
export type PlateKind = "scale" | "wave" | "calendar" | "vortex" | "board" | "storefront";

export type Lab = {
  id: string;
  code: string;
  title: string;
  kind: string;
  summary: string;
  detail: string;
  architecture: string[];
  stack: string[];
  facts: { label: string; value: string }[];
  factsNote?: string;
  links: { label: string; href: string }[];
  award?: string;
  plate: PlateKind;
};

export const labs: Lab[] = [
  {
    id: "lab-01",
    code: "LAB-01",
    title: "DBATU SGPA & CGPA Calculator",
    kind: "Education utility",
    summary: "Interactive CBCS 10-point university grade converter serving CSMSS, JNEC, DIEMS, MIT and MGM students.",
    detail:
      "Dr. Babasaheb Ambedkar Technological University runs on a 10-point Choice Based Credit System. Working out SGPA and CGPA by hand means credit-weighted maths, audit-course exclusions and non-linear grade points. The calculator applies the official formulas instantly for engineering students across the university's 100+ affiliated colleges.",
    architecture: [
      "Exact formula compliance — SGPA = Σ(Cᵢ × Gᵢ) ÷ ΣCᵢ, and Percentage = (CGPA − 0.75) × 10.",
      "Audit-course rule engine — a 0-credit subject locks its grade to “–” and is excluded from both totals.",
      "Touch-first interface — segmented controls and 44px minimum inputs.",
      "Structured data — WebApplication, FAQPage and EducationalOrganization JSON-LD schemas.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "JSON-LD", "Edge hosting"],
    facts: [
      { label: "Grade scale", value: "CBCS 10-point" },
      { label: "Percentage formula", value: "(CGPA − 0.75) × 10" },
      { label: "Affiliated colleges", value: "100+" },
    ],
    links: [{ label: "Launch live calculator", href: "https://dbatu-sgpa-cgpa.sscodehub.in/" }],
    plate: "scale",
  },
  {
    id: "lab-02",
    code: "LAB-02",
    title: "Alpha AI Assistant",
    kind: "Multi-modal AI",
    summary: "Multi-modal voice and document AI assistant — Python, Gemini API, OS automation, low-latency cloud edge.",
    detail:
      "An assistant that accepts voice commands, text queries and documents, reasons over them with the Gemini API, and carries out tasks on the PC through OS automation — with streamed responses so feedback is instant.",
    architecture: [
      "Multi-modal input — text queries, technical documents and vision inputs analysed in real time.",
      "Low-latency streaming — token-by-token responses in the interface.",
      "OS automation — voice commands mapped to desktop tasks.",
      "Serverless cloud edge — deployed with zero cold-start latency.",
    ],
    stack: ["Python", "Gemini API", "OS automation", "Cloud edge"],
    facts: [
      { label: "Recognition", value: "3rd Prize — Ignite Expo 2K26" },
      { label: "Inputs", value: "Voice · text · documents" },
    ],
    links: [],
    award: "3RD PRIZE — IGNITE EXPO 2K26",
    plate: "wave",
  },
  {
    id: "lab-03",
    code: "LAB-03",
    title: "Hotel Pro",
    kind: "Hospitality platform",
    summary: "Hospitality booking, operations and management web platform.",
    detail:
      "A complete hotel management system: a booking engine for guests on the front, and an admin dashboard that runs operations behind it.",
    architecture: [
      "Booking engine — room discovery and reservation flow for guests.",
      "Admin dashboard — operations and management in one panel.",
      "Responsive front end — the same flow on phone, tablet and desktop.",
    ],
    stack: ["Web platform", "Booking engine", "Admin dashboard"],
    facts: [
      { label: "Scope", value: "Booking · operations · management" },
      { label: "Surface", value: "Guest site + admin panel" },
    ],
    links: [{ label: "Visit live build", href: "https://luxuryhotelwebsite.netlify.app/" }],
    plate: "calendar",
  },
  {
    id: "lab-04",
    code: "LAB-04",
    title: "Tech Vortex 2K26",
    kind: "3D event portal",
    summary: "Custom Three.js 3D interactive event portal with a Firebase backend for the CSMSS Electronics VLSI Department.",
    detail:
      "The registration and event-catalogue site for a national-level engineering festival. A hand-written front end with a Three.js interactive layer, backed by Cloud Firestore in real time — built to absorb the launch-day rush.",
    architecture: [
      "Three.js interactive layer — a custom 3D scene as the portal's front door.",
      "Cloud Firestore — registrations and event data in a real-time database.",
      "Static edge delivery — raw HTML, CSS and JavaScript served from the CDN.",
    ],
    stack: ["Three.js", "Firebase", "Cloud Firestore", "JavaScript"],
    facts: [
      { label: "Concurrent users", value: "10k+" },
      { label: "Load time", value: "0.4s" },
      { label: "Downtime", value: "0%" },
    ],
    factsNote: "Launch metrics as published in our TechVortex case study.",
    links: [{ label: "Visit live portal", href: "https://vlsivortex.web.app/" }],
    plate: "vortex",
  },
  {
    id: "lab-05",
    code: "LAB-05",
    title: "Code Quest Arena",
    kind: "Competition platform",
    summary: "Real-time AI-evaluated coding competition platform with automated grading and a live leaderboard.",
    detail:
      "An automated competition platform: build logic, code-output checks, AI judging and leaderboards that update as submissions land — so organisers run the event instead of marking it.",
    architecture: [
      "Submission pipeline — build logic and code-output verification.",
      "AI evaluation — automated judging and grading of entries.",
      "Live leaderboard — rankings update in real time.",
    ],
    stack: ["Real-time backend", "AI evaluation", "Automated grading", "Live leaderboard"],
    facts: [
      { label: "Judging", value: "AI-evaluated" },
      { label: "Leaderboard", value: "Real-time" },
    ],
    links: [{ label: "Visit live arena", href: "https://bytearena-blue.vercel.app/" }],
    plate: "board",
  },
  {
    id: "lab-06",
    code: "LAB-06",
    title: "Smiley Bakers & Navsacha Shanidev Temple",
    kind: "Client production",
    summary: "Production regional storefront and community web portals.",
    detail:
      "Two production client builds. Smiley Bakers is the online platform for a premium cake bakery in Chhatrapati Sambhajinagar. Navsacha Shanidev is the portal for a Shani temple in Halgara, Latur — moved off a heavy WordPress install onto a serverless edge layout tuned for mobile visitors.",
    architecture: [
      "Storefront — a custom catalogue built around the bakery's signature cakes.",
      "Community portal — a mobile-first informational site for the temple.",
      "Serverless edge — both served from a CDN with no CMS runtime behind them.",
    ],
    stack: ["Custom front end", "Serverless edge", "Mobile-first", "SEO"],
    facts: [
      { label: "Mobile Core Web Vitals", value: "100/100" },
      { label: "SEO boost", value: "80%" },
      { label: "Hosting fee", value: "₹0" },
    ],
    factsNote: "Temple portal results as published in our case study.",
    links: [
      { label: "Visit Smiley Bakers", href: "https://www.smileybakers.in" },
      { label: "Visit temple portal", href: "https://navsachashanidevmandir.vercel.app/" },
    ],
    plate: "storefront",
  },
];

export const trusted = [
  { name: "Smiley Bakers", lab: "lab-06", note: "Storefront — Chh. Sambhajinagar" },
  { name: "Navsacha Shani dev Mandir", lab: "lab-06", note: "Community portal — Halgara, Latur" },
  { name: "CSMSS VLSI Department", lab: "lab-04", note: "Tech Vortex 2K26 event portal" },
];

/* ───────── Plans ───────── */
export type PlanTrack = "web" | "app";
export type TierId = "basic" | "standard" | "premium";
export type PlanKey = "web-basic" | "web-standard" | "web-premium" | "app-basic" | "app-standard" | "app-premium";

export const trackLabel: Record<PlanTrack, string> = { web: "Web Development", app: "App Development" };

export type Tier = {
  id: TierId;
  name: string;
  price: number | null;
  audience: string;
  features: Record<PlanTrack, string[]>;
};

export const tiers: Tier[] = [
  {
    id: "basic",
    name: "Basic",
    price: 9999,
    audience: "Small shops, cafes, portfolios",
    features: {
      web: ["1–5 page website", "Responsive design", "Basic UI design", "Contact form integration", "1 month support"],
      app: ["Single page / screen app", "Responsive design", "Basic UI design", "Contact form integration", "1 month support"],
    },
  },
  {
    id: "standard",
    name: "Standard",
    price: 24999,
    audience: "Businesses, hotels, startups",
    features: {
      web: ["Multi-page website (01–10)", "Basic admin dashboard", "Contact & inquiry forms", "Custom design & branding", "WhatsApp & map integration", "SEO optimization", "1 month support"],
      app: ["Multi-screen app (01–10)", "Basic admin dashboard", "Contact & inquiry forms", "Custom design & branding", "WhatsApp & map integration", "App store optimization", "1 month support"],
    },
  },
  {
    id: "premium",
    name: "Premium",
    price: 39999,
    audience: "Growing businesses & companies",
    features: {
      web: ["Fully custom website", "Advanced admin panel", "Authentication system", "Hosting & domain setup", "Firebase backend integration", "Advanced animations & UI", "SEO setup", "2 months technical support"],
      app: ["Fully custom app", "Advanced admin panel", "Authentication system", "Play Store / App Store setup", "Firebase backend integration", "Advanced animations & UI", "Push notification setup", "2 months technical support"],
    },
  },
];

export function planFromKey(key: string | undefined | null) {
  if (!key) return null;
  const [track, tierId] = key.split("-") as [PlanTrack, TierId];
  const tier = tiers.find((t) => t.id === tierId);
  if (!tier || tier.price === null || (track !== "web" && track !== "app")) return null;
  return { key: key as PlanKey, track, tier, price: tier.price, label: `${tier.name} — ${trackLabel[track]}` };
}

export type Cell = string | boolean;
export const matrix: Record<PlanTrack, { feature: string; values: [Cell, Cell, Cell] }[]> = {
  web: [
    { feature: "Responsive", values: [true, true, true] },
    { feature: "Pages", values: ["1–5", "1–10", "Unlimited"] },
    { feature: "Admin panel", values: [false, "Basic", "Advanced"] },
    { feature: "SEO", values: ["Basic", "Advanced", "Pro"] },
    { feature: "Payments", values: [false, false, true] },
  ],
  app: [
    { feature: "Responsive", values: [true, true, true] },
    { feature: "Screens", values: ["3–4", "1–10", "Unlimited"] },
    { feature: "Offline mode", values: [true, true, true] },
    { feature: "Firebase / DB", values: [false, true, true] },
    { feature: "Play / App Store", values: [false, true, true] },
    { feature: "Push notifications", values: [false, false, true] },
  ],
};

/* ───────── Feature value allocation (from the published breakdown pages) ───────── */
export type Discipline = "ux" | "eng" | "backend" | "seo" | "qa";
export const disciplines: { id: Discipline; label: string }[] = [
  { id: "ux", label: "UI/UX Architecture" },
  { id: "eng", label: "Engineering" },
  { id: "backend", label: "Backend / Security" },
  { id: "seo", label: "SEO / Performance" },
  { id: "qa", label: "QA / Support" },
];

type Slice = { feature: string; pct: number; d: Discipline };
export const allocation: Record<PlanTrack, Record<TierId, Slice[]>> = {
  web: {
    basic: [
      { feature: "Basic UI design", pct: 20, d: "ux" },
      { feature: "1–5 page website", pct: 30, d: "eng" },
      { feature: "Responsive design", pct: 20, d: "eng" },
      { feature: "Contact & inquiry forms", pct: 15, d: "backend" },
      { feature: "1 month technical support", pct: 15, d: "qa" },
    ],
    standard: [
      { feature: "Custom design & branding", pct: 20, d: "ux" },
      { feature: "Multi-page website (1–10)", pct: 22.5, d: "eng" },
      { feature: "WhatsApp + map integration", pct: 7.5, d: "eng" },
      { feature: "Basic admin dashboard", pct: 15, d: "backend" },
      { feature: "Contact & inquiry forms", pct: 7.5, d: "backend" },
      { feature: "SEO optimization", pct: 17.5, d: "seo" },
      { feature: "1 month technical support", pct: 10, d: "qa" },
    ],
    premium: [
      { feature: "Advanced animations & UI", pct: 9.26, d: "ux" },
      { feature: "Fully custom website", pct: 24.07, d: "eng" },
      { feature: "Advanced admin panel", pct: 14.82, d: "backend" },
      { feature: "Firebase backend integration", pct: 14.82, d: "backend" },
      { feature: "Authentication system", pct: 9.26, d: "backend" },
      { feature: "1-year hosting + .IN domain", pct: 9.26, d: "seo" },
      { feature: "SEO setup", pct: 11.11, d: "seo" },
      { feature: "2 months technical support", pct: 7.41, d: "qa" },
    ],
  },
  app: {
    basic: [
      { feature: "Basic UI design", pct: 20, d: "ux" },
      { feature: "Single screen app", pct: 30, d: "eng" },
      { feature: "Responsive design", pct: 15, d: "eng" },
      { feature: "Contact form integration", pct: 20, d: "backend" },
      { feature: "1 month support", pct: 15, d: "qa" },
    ],
    standard: [
      { feature: "Custom design & branding", pct: 17, d: "ux" },
      { feature: "Multi-screen app (1–10)", pct: 25, d: "eng" },
      { feature: "WhatsApp + map integration", pct: 10, d: "eng" },
      { feature: "Basic admin dashboard", pct: 15, d: "backend" },
      { feature: "Contact & inquiry forms", pct: 8, d: "backend" },
      { feature: "App Store optimization", pct: 10, d: "seo" },
      { feature: "1 month support", pct: 15, d: "qa" },
    ],
    premium: [
      { feature: "Advanced animations & UI", pct: 10, d: "ux" },
      { feature: "Fully custom app", pct: 24, d: "eng" },
      { feature: "Advanced admin panel", pct: 13, d: "backend" },
      { feature: "Firebase backend integration", pct: 15, d: "backend" },
      { feature: "Authentication system", pct: 10, d: "backend" },
      { feature: "Push notification setup", pct: 8, d: "backend" },
      { feature: "Play Store / App Store setup", pct: 8, d: "seo" },
      { feature: "2 months technical support", pct: 12, d: "qa" },
    ],
  },
};

/* ───────── Refund policy (exact business rules) ───────── */
export const REFUND_POLICY =
  "50% refund eligible if cancelled within 24 hours of deposit; processed within 5–7 business days to original source. Post-24h deposits allocate dedicated engineering capacity and are non-refundable.";

/* ───────── Leadership & process ───────── */
export const founders = [
  {
    id: "F-01",
    monogram: "SS",
    name: "Swapnil Shinde",
    role: "Founder, Lead Developer & CEO",
    bio: "Software engineer specialising in frontend performance engineering, serverless architecture and edge-computing databases. He started SS Code Hub to replace template bloat with hand-crafted source code that ranks and converts.",
    link: "https://linkedin.com/in/swapnilshinde44",
  },
  {
    id: "F-02",
    monogram: "RG",
    name: "Rushikesh Gavhane",
    role: "Co-Founder & CFO",
    bio: "Oversees financial planning, cloud-operations scaling and business operations. His work budgeting serverless infrastructure keeps every client deployment cost-effective and tightly optimised.",
    link: "https://linkedin.com/in/rushikeshg2875",
  },
];

export const delivery = [
  {
    code: "01",
    title: "Discovery & strategy",
    window: "Day 01",
    body: "We analyse your business processes, user demographics and SEO requirements, then structure a layout plan built to rank on Google and AI search engines.",
  },
  {
    code: "02",
    title: "Custom UI/UX design",
    window: "Day 02–03",
    body: "Original wireframes in Figma. No generic templates — the interface is designed to be visually premium, memorable and laid out to convert.",
  },
  {
    code: "03",
    title: "Real-time development",
    window: "Day 03–07",
    body: "Clean, semantic code integrated directly with Firebase. You get real test links to follow progress as it happens.",
  },
  {
    code: "04",
    title: "Core Web Vitals tuning",
    window: "Day 08–09",
    body: "Image compression, minified CSS and JS, and lazy loading — tuned against Google PageSpeed Insights before anything goes live.",
  },
  {
    code: "05",
    title: "Serverless edge deploy",
    window: "Day 10",
    body: "Deployment to Firebase Hosting's global CDN: ₹0 base hosting, SSL certification and near-zero latency worldwide.",
  },
];

/* ───────── Careers ───────── */
export type Role = {
  id: string;
  track: "development" | "design";
  type: string;
  title: string;
  terms: string;
  body: string;
  requirements: string[];
  cta: string;
};

export const roles: Role[] = [
  {
    id: "dev-intern",
    track: "development",
    type: "Internship",
    title: "Software Developer Intern",
    terms: "Remote / Hybrid · 3–6 months",
    body: "Work directly on production codebases for real client products. Learn modern stacks and build robust features.",
    requirements: [
      "Basic knowledge of HTML, CSS, JavaScript",
      "Familiarity with Python, Node.js or Flutter",
      "Passion for writing clean, readable code",
      "Basic understanding of Git / GitHub",
      "Weekly commitment of 20+ hours",
    ],
    cta: "Apply now",
  },
  {
    id: "freelance-dev",
    track: "development",
    type: "Contract",
    title: "Freelance Web/App Developer",
    terms: "Fully remote · Project-based",
    body: "Collaborate with us on dynamic client projects. Get matched with developer work that fits your expertise.",
    requirements: [
      "Strong React, Vue, or Angular skills",
      "High proficiency in Flutter / Firebase",
      "Portfolio showing live deployed sites/apps",
      "Ability to meet project deadlines independently",
      "Experience with API integrations & state management",
    ],
    cta: "Join network",
  },
  {
    id: "ui-ux",
    track: "design",
    type: "Internship / Freelance",
    title: "UI/UX Designer",
    terms: "Remote · Flexible",
    body: "Craft premium user interfaces and wireframes. Bring visual excellence to our clients' products.",
    requirements: [
      "Proficient in Figma, Adobe XD or Illustrator",
      "Strong eye for typography, layout, and colors",
      "Creative mind with user-centric approach",
      "Ability to create interactive wireframes & prototypes",
      "Portfolio of design projects / case studies",
    ],
    cta: "Apply now",
  },
  {
    id: "content",
    track: "design",
    type: "Internship / Freelance",
    title: "Content Creator",
    terms: "Remote · Flexible",
    body: "Create engaging visual and written content for our brand and clients. Manage social media campaigns and help tell our story.",
    requirements: [
      "Excellent copywriting and storytelling skills",
      "Basic video editing & graphic design (Canva, CapCut, etc.)",
      "Familiarity with SEO and social media algorithms",
      "Ability to create engaging reels, shorts, and posts",
      "Portfolio of past content / writing projects",
    ],
    cta: "Apply now",
  },
];

export const TALENT_NETWORK = { id: "talent-network", title: "Talent Network — general profile" };

export const whyWork = [
  { title: "Real projects", body: "No dummy tasks. Hands-on experience building production software for active business clients." },
  { title: "Mentorship", body: "Work directly under our senior developers and founders, with constructive feedback throughout." },
  { title: "Flexible tracks", body: "Freelance, project-based, hybrid or remote. We respect your schedule." },
  { title: "Launchpad", body: "Leave with a portfolio of shipped, production work." },
];

/* ───────── FAQ ───────── */
export const faqs = [
  {
    q: "How do I verify a manual payment?",
    a: "Send a screenshot of your payment, or the 12-digit UTR, to us on WhatsApp. Once verified, your order status is updated.",
  },
  {
    q: "Can I customize the plans?",
    a: "Yes. Contact us directly on WhatsApp for a custom quote tailored to your specific needs.",
  },
  {
    q: "What technologies do you use?",
    a: "We specialize in React, Node.js, Firebase, Flutter, and Python for AI integration.",
  },
  {
    q: "What is the best choice: custom code or WordPress?",
    a: "For businesses prioritising speed, safety and search ranking, custom code is the stronger choice. Custom sites load in under a second, are not exposed to CMS vulnerabilities, and avoid the monthly hosting fees of template builders.",
  },
  {
    q: "Why does website loading speed impact business sales?",
    a: "53% of mobile users leave pages that take more than 3 seconds to load. Bringing load time under one second keeps those visitors on the page long enough to convert.",
  },
  {
    q: "How does serverless edge hosting benefit clients?",
    a: "Hosting on a serverless edge CDN such as Firebase Hosting means ₹0 base hosting costs and no cold starts. Pages are served from locations close to each visitor, which removes lag and absorbs traffic spikes.",
  },
];
