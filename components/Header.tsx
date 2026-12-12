import Link from "next/link";

export default function Header({ pct }: { pct?: number }) {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/">
          <span className="mark">
            <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 13 L8 3 L13 13 L8 10Z" fill="#fff" /></svg>
          </span>
          <span>
            AI Builder Academy
            <small style={{ display: "block", font: "500 12px Inter,sans-serif", color: "var(--mute)" }}>Turn your idea into real software</small>
          </span>
        </Link>
        <nav>
          {pct !== undefined && <span className="pill">{pct}% complete</span>}
          <Link className="btn ghost hide-s" href="/#curriculum">Curriculum</Link>
          <Link className="btn red" href="/learn">{pct !== undefined ? "Continue" : "Start free"}</Link>
        </nav>
      </div>
    </header>
  );
}
