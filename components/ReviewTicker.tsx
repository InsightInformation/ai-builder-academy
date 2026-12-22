"use client";
import { useEffect, useState } from "react";

type R = { id: string; rating: number; body: string; name: string; purchased: boolean; progress: number; knowsFounder: boolean; date: string };

const who = (r: R) => [r.purchased ? "Verified student" : r.progress > 0 ? "Took the free module" : "", r.knowsFounder ? "Knows the founder" : ""].filter(Boolean).join(" · ");
const when = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });

function short(text: string, max = 110) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
}

// A slow carousel of real, approved review cards along the bottom of the screen.
// New reviews join on their own once approved. Hidden until there's at least one; can be closed.
export default function ReviewTicker() {
  const [d, setD] = useState<{ reviews: R[]; count: number; avg: number } | null>(null);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    fetch("/api/reviews").then((r) => r.json()).then(setD).catch(() => {});
  }, []);
  if (closed || !d || !d.reviews?.length) return null;
  const reviews = d.reviews;
  // Repeat the set an even number of times so the loop is seamless with any number of reviews.
  const reps = Math.max(2, Math.ceil(6 / reviews.length) * 2);
  const items = Array.from({ length: reps }, () => reviews).flat();
  const seconds = items.length * 7;
  return (
    <aside className="rcar" aria-label="Student reviews">
      <div className="rcar-head">
        <span className="rcar-stars" aria-hidden>★★★★★</span>
        <b>{d.avg.toFixed(1)}</b>
        <span className="rcar-sum">{d.count} real review{d.count === 1 ? "" : "s"}, unedited</span>
        <a className="rcar-all" href="#reviews">Read all</a>
        <button className="rcar-x" onClick={() => setClosed(true)} aria-label="Hide reviews">×</button>
      </div>
      <div className="rcar-viewport">
        <div className="rcar-track" style={{ animationDuration: `${seconds}s` }}>
          {items.map((r, i) => (
            <figure className="rcar-card" key={`${r.id}-${i}`} aria-hidden={i >= reviews.length}>
              <div className="rcar-who">
                <span className="rcar-av" aria-hidden>{initials(r.name)}</span>
                <div className="rcar-id">
                  <b>{r.name} <time>{when(r.date)}</time></b>
                  <span className="rcar-meta">
                    <span className="rcar-stars" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}</span>
                    {who(r) ? <> {who(r)}</> : null}
                  </span>
                </div>
              </div>
              <blockquote>&ldquo;{short(r.body)}&rdquo;</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </aside>
  );
}
