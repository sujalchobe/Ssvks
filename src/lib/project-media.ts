export type ProjectMedia = {
  image: string;
  secondary?: string;
  background: string;
  address: string;
  caption: string;
  category: string;
};

/** Screenshots from SS Code Hub's published portfolio. */
export const projectMedia: Record<string, ProjectMedia> = {
  "lab-01": {
    image: "/work/calculator.webp",
    background: "#e1e6df",
    address: "dbatu-sgpa-cgpa.sscodehub.in",
    caption: "An everyday university tool. Engineered to get the maths right.",
    category: "Product design / Web engineering",
  },
  "lab-02": {
    image: "/work/alpha.webp",
    background: "#d4d8db",
    address: "Alpha / desktop assistant",
    caption: "Voice, vision and real-world actions. One assistant.",
    category: "Artificial intelligence / Python",
  },
  "lab-03": {
    image: "/work/hotel.webp",
    background: "#e9e2d7",
    address: "luxuryhotelwebsite.netlify.app",
    caption: "A better front desk, on every screen.",
    category: "Hospitality / Booking platform",
  },
  "lab-04": {
    image: "/work/techvortex.webp",
    background: "#d9ddd9",
    address: "vlsivortex.web.app",
    caption: "A national-level tech fest, brought to life on the web.",
    category: "Experience design / Three.js / Firebase",
  },
  "lab-05": {
    image: "/work/arena.webp",
    background: "#deded6",
    address: "bytearena-blue.vercel.app",
    caption: "Competition without the administrative overhead.",
    category: "Real-time platform / AI evaluation",
  },
  "lab-06": {
    image: "/work/smiley.webp",
    secondary: "/work/temple.webp",
    background: "#e8ddcb",
    address: "smileybakers.in / navsachashanidevmandir.vercel.app",
    caption: "Local businesses. Digital experiences with character.",
    category: "Brand websites / Regional commerce",
  },
};

export const projectOrder = ["lab-04", "lab-06", "lab-01", "lab-02", "lab-05", "lab-03"];

/* Shared presentation data (plain module — safe for both server pages and client sections). */
export const TONES: Record<string, { bg: string; light: boolean }> = {
  "lab-04": { bg: "#2e5f63", light: true },
  "lab-06": { bg: "#bfae99", light: false },
  "lab-01": { bg: "#c8d8d1", light: false },
  "lab-02": { bg: "#2b2a27", light: true },
  "lab-05": { bg: "#66673f", light: true },
  "lab-03": { bg: "#6e6366", light: true },
};
export const SHORT_TITLES: Record<string, string> = { "lab-01": "DBATU Grade Calculator", "lab-06": "Smiley Bakers & Navsacha" };
export const NOTES: Record<string, string> = {
  "lab-01": "Official CBCS formulas, built for engineering students.",
  "lab-02": "Voice, documents and real actions on the desktop.",
  "lab-03": "Bookings, operations and the guest experience.",
  "lab-04": "A national tech fest portal built for 10k+ concurrent users.",
  "lab-05": "AI-evaluated submissions and a live leaderboard.",
  "lab-06": "A cake storefront and a temple portal, live in production.",
};
export const WORK_SERVICES: Record<string, string[]> = {
  "lab-01": ["web-development"],
  "lab-02": ["ai-development"],
  "lab-03": ["web-development", "business-automation"],
  "lab-04": ["web-development"],
  "lab-05": ["ai-development", "business-automation"],
  "lab-06": ["web-development"],
};
