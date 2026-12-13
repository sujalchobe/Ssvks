import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Preserve every URL indexed on the previous sscodehub.in build (301s keep their search equity).
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/web-development", destination: "/services/web-development", permanent: true },
      { source: "/ecommerce-development", destination: "/services/web-development", permanent: true },
      { source: "/mobile-app-development", destination: "/services/flutter-app-development", permanent: true },
      { source: "/ai-development", destination: "/services/ai-development", permanent: true },
      { source: "/business-automation", destination: "/services/business-automation", permanent: true },
      { source: "/custom-software-development", destination: "/services/business-automation", permanent: true },
      { source: "/projects/alpha-ai", destination: "/work/alpha-ai-assistant", permanent: true },
      { source: "/projects/dbatu-sgpa-calculator", destination: "/work/dbatu-sgpa-cgpa-calculator", permanent: true },
      { source: "/about.html", destination: "/#studio", permanent: true },
      { source: "/careers.html", destination: "/#careers", permanent: true },
      { source: "/intern.html", destination: "/intern", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      { source: "/terms.html", destination: "/terms", permanent: true },
      { source: "/web-breakdown.html", destination: "/#plans", permanent: true },
      { source: "/app-breakdown.html", destination: "/#plans", permanent: true },
    ];
  },
};

export default nextConfig;
