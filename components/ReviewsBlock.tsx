"use client";
import { useEffect, useState } from "react";

type R = { id: string; rating: number; body: string; name: string; progress: number; purchased: boolean; knowsFounder: boolean };

// Real, approved student reviews. Renders nothing until there's at least one.
export default function ReviewsBlock({ title = "What students say" }: { title?: string }) {
  const [d, setD] = useState<{ reviews: R[]; count: number; avg: number } | null>(null);
  useEffect(() => { fetch("/api/reviews").then((r) => r.json()).then(setD).catch(() => {}); }, []);
  if (!d || !d.count) return null;
  return (
    <section className="st-block rv" id="reviews">
      <h2>{title}</h2>
      <p className="rv-sum"><span className="rv-stars">{"★".repeat(Math.round(d.avg))}</span> {d.avg.toFixed(1)} from {d.count} student review{d.count === 1 ? "" : "s"}</p>
      <div className="rv-grid">
        {d.reviews.map((r) => (
          <figure key={r.id} className="rv-card">
            <div className="rv-stars" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span>{"★".repeat(5 - r.rating)}</span></div>
            <blockquote>{r.body}</blockquote>
            <figcaption><b>{r.name}</b><span>{r.purchased ? "Verified student" : r.progress > 0 ? "Took the free module" : "Reviewer"}{r.knowsFounder ? " · Knows the founder" : ""}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
