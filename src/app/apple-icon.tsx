import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the same lattice star as the header, rendered at 180px. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f1ece2" }}>
        <div
          style={{
            width: 132,
            height: 132,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#2e5f63",
            borderRadius: 32,
          }}
        >
          <svg width="90" height="90" viewBox="0 0 40 40" fill="none">
            <rect x="10" y="10" width="20" height="20" stroke="#f4ecdc" strokeWidth="1.25" />
            <path d="M20 4.5 35.5 20 20 35.5 4.5 20Z" stroke="#f4ecdc" strokeWidth="1.25" />
            <rect x="18.25" y="18.25" width="3.5" height="3.5" fill="#c8553d" />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
