import { ImageResponse } from "next/og";

export const alt = "AI Builder Academy — Turn your idea into real software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(120deg, #e6ecff 0%, #efe8ff 45%, #e3f6ec 100%)", color: "#0c0d10", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="#0c0d10" /><path d="M50 17C37.5 17 29 26 29 37.5c0 7.5 3.6 12.8 8.5 16.9 1.8 1.5 2.5 3.2 2.5 5.2V61h20v-1.4c0-2 .7-3.7 2.5-5.2C67.4 50.3 71 45 71 37.5 71 26 62.5 17 50 17Z" fill="#fff" /><rect x="43" y="30" width="14" height="14" rx="3.5" fill="#9db4ff" /><rect x="38" y="66" width="11" height="9" rx="2.5" fill="#fff" /><rect x="51" y="66" width="11" height="9" rx="2.5" fill="#fff" opacity=".6" /></svg>
          <div style={{ fontSize: 34, fontWeight: 700 }}>AI Builder Academy</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 900 }}>Turn your idea into real software, starting from zero.</div>
          <div style={{ fontSize: 30, color: "#55565c", marginTop: 24 }}>11 modules · 5 live projects · Verifiable certificate</div>
        </div>
      </div>
    ),
    size,
  );
}
