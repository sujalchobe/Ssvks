import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { fontMono, fontSans, fontSerif } from "./fonts";
import { Providers } from "@/components/chrome/providers";
import { Nav } from "@/components/chrome/nav";
import { Footer } from "@/components/chrome/footer";
import { Reticle, XrayHud } from "@/components/chrome/reticle";
import { GlobalDrawers } from "@/components/drawers/global-drawers";
import { JsonLd, organizationLd, websiteLd } from "@/components/seo/json-ld";
import { SITE } from "@/lib/seo";

const TITLE = "Web & App Development Company in Chhatrapati Sambhajinagar | SS Code Hub";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: "%s | SS Code Hub" },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "web development company in Chhatrapati Sambhajinagar",
    "website development Aurangabad",
    "Flutter app development Maharashtra",
    "AI development company India",
    "custom software development",
    "SS Code Hub",
  ],
  authors: SITE.founders.map((f) => ({ name: f.name, url: f.url })),
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    title: TITLE,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: SITE.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#d1bc99",
  colorScheme: "light",
};

// Before first paint: arm reveal animations only when motion is allowed.
const MOTION_GATE = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${fontSerif.variable} ${fontSans.variable} ${fontMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_GATE }} />
        <JsonLd data={[organizationLd(), websiteLd()]} />
      </head>
      <body className="theme-paper font-sans antialiased">
        <Providers>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <GlobalDrawers />
          <XrayHud />
          <Reticle />
        </Providers>
      </body>
    </html>
  );
}
