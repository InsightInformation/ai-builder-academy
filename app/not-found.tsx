import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="band"><div className="wrap" style={{ maxWidth: 640, textAlign: "center", padding: "60px 0" }}>
        <div style={{ font: '700 72px "Geist",sans-serif', color: "var(--red)" }}>404</div>
        <h1 style={{ fontSize: "clamp(28px,4vw,40px)" }}>This page doesn&apos;t exist</h1>
        <p style={{ color: "var(--mute)" }}>The link may be old or mistyped. Here&apos;s where you probably want to go:</p>
        <div className="ctas" style={{ justifyContent: "center" }}>
          <Link className="btn red" href="/learn">Go to my course</Link>
          <Link className="btn ghost" href="/">Home page</Link>
        </div>
      </div></main>
      <Footer />
    </>
  );
}
