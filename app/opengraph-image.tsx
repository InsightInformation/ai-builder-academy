import { ImageResponse } from "next/og";

export const alt = "AI Builder Academy — Build your business online with AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(120deg, #e6ecff 0%, #efe8ff 45%, #e3f6ec 100%)", color: "#0c0d10", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="#0c0d10"/><path d="M50 12C36.2 12 26.5 21.9 26.5 34.6c0 8.2 3.9 14.1 9.4 18.6 2 1.7 3 3.6 3 5.9V61h22.2v-1.9c0-2.3 1-4.2 3-5.9 5.5-4.5 9.4-10.4 9.4-18.6C73.5 21.9 63.8 12 50 12Z" fill="#fff"/> <rect x="40.5" y="34.5" width="8.5" height="8.5" rx="2" fill="#0c0d10"/><rect x="51" y="34.5" width="8.5" height="8.5" rx="2" fill="#0c0d10"/> <rect x="40.5" y="24" width="8.5" height="8.5" rx="2" fill="#0c0d10"/> <rect x="51.3" y="23.3" width="8" height="8" rx="1.8" fill="#8fa6ff" transform="rotate(45 55.3 27.3)"/><rect x="38.5" y="65" width="10.5" height="8" rx="2.5" fill="#fff"/><rect x="51" y="65" width="10.5" height="8" rx="2.5" fill="#cdbfff"/><rect x="44.5" y="76" width="11" height="8" rx="2.5" fill="#fff"/></svg>
          <div style={{ fontSize: 34, fontWeight: 700 }}>AI Builder Academy</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 900 }}>Build your business online with AI, starting from zero.</div>
          <div style={{ fontSize: 30, color: "#55565c", marginTop: 24 }}>12 modules · 5 live projects · Verifiable certificate</div>
        </div>
      </div>
    ),
    size,
  );
}
