import localFont from "next/font/local";

// Self-hosted variable fonts — preloaded with metric-matched fallbacks (no layout shift).

/** Source Serif 4 with the optical-size axis: display sizes get the high-contrast cut automatically. */
export const fontSerif = localFont({
  src: "../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2",
  variable: "--font-serif4",
  weight: "200 900",
  display: "swap",
});

export const fontSans = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

export const fontMono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jb",
  weight: "100 800",
  display: "swap",
  preload: false,
});
