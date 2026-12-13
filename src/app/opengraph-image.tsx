import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "SS Code Hub — Vision, engineered. Web, app & AI development studio in Chhatrapati Sambhajinagar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const art = await readFile(join(process.cwd(), "public/art/og-base.jpg"));
  const src = `data:image/jpeg;base64,${art.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative", background: "#d1bc99" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={1200} height={630} alt="" style={{ position: "absolute", left: 0, top: 0 }} />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 720,
            height: 630,
            display: "flex",
            background: "linear-gradient(90deg, rgba(209,188,153,0.97) 0%, rgba(209,188,153,0.9) 62%, rgba(209,188,153,0) 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 72, top: 150, display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ fontSize: 24, color: "#463f33", letterSpacing: 0.5 }}>SS Code Hub · Chhatrapati Sambhajinagar</div>
          <div style={{ marginTop: 22, fontSize: 92, lineHeight: 1, color: "#2b2a27", letterSpacing: -3 }}>Vision, engineered.</div>
          <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.3, color: "#2b2a27" }}>Custom websites, Flutter apps & AI systems — built for sub-second speed.</div>
        </div>
      </div>
    ),
    size,
  );
}
