import { ImageResponse } from "next/og";

export const alt = "AI Builder Academy — Turn your idea into real software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "radial-gradient(ellipse 60% 70% at 85% 50%, rgba(232,37,26,.45), transparent 70%), #0e1114", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 14, background: "#0c0d10", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="38" height="38" viewBox="0 0 16 16"><path d="M3 13 L8 3 L13 13 L8 10Z" fill="#fff" /></svg>
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>AI Builder Academy</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 900 }}>Turn your idea into real software, starting from zero.</div>
          <div style={{ fontSize: 30, color: "#b4bdc6", marginTop: 24 }}>11 modules · 5 live projects · Verifiable certificate</div>
        </div>
      </div>
    ),
    size,
  );
}
