"use client";

import { useMemo, useState } from "react";
import type { PublicModule } from "@/lib/types";

// Daily spaced review: three knowledge-check questions from lessons already finished, mixed across modules.
// Retrieving older material at intervals (and mixing topics) improves long-term memory.
type Item = { id: string; label: string; q: string; o: string[]; a: number; w: string };

function seeded(seed: number) {
  let s = seed;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

export default function ReviewCard({ course, done, current }: { course: PublicModule[]; done: Record<string, true>; current: string }) {
  const items = useMemo(() => {
    const pool: Item[] = [];
    course.forEach((m, mi) => m.ch.forEach((c, ci) => c.pg.forEach((p, pi) => {
      const id = `m${mi}c${ci}p${pi}`;
      if (done[id] && p.q?.o?.length && id !== current) pool.push({ id, label: `Module ${mi} · ${p.t}`, q: p.q.q, o: p.q.o, a: p.q.a, w: p.q.w });
    })));
    const today = new Date();
    const rnd = seeded(today.getFullYear() * 400 + today.getMonth() * 31 + today.getDate());
    // Favor older lessons slightly: weight by position (earlier = more likely to be due for review).
    const picked: Item[] = [];
    const copy = [...pool];
    while (picked.length < 3 && copy.length) {
      const i = Math.floor(Math.pow(rnd(), 1.4) * copy.length);
      picked.push(copy.splice(i, 1)[0]);
    }
    return picked.map((it) => {
      const order = it.o.map((_, i) => i).sort(() => rnd() - 0.5);
      return { ...it, order };
    });
  }, [course, done, current]);
  const [ans, setAns] = useState<Record<string, number>>({});

  if (items.length < 3) return null;
  const score = items.filter((it) => ans[it.id] === it.a).length;
  const finished = items.every((it) => ans[it.id] !== undefined);

  return (
    <div className="review">
      <div className="reviewhead">
        <div>
          <div className="offer-kicker" style={{ marginBottom: 4 }}>Daily review · 2 minutes</div>
          <strong>Keep it fresh: three questions from earlier lessons</strong>
        </div>
        {finished && <span className="chip ok">{score} of 3</span>}
      </div>
      {items.map((it) => {
        const picked = ans[it.id];
        return (
          <div className="ritem" key={it.id}>
            <div className="small">{it.label}</div>
            <div style={{ fontWeight: 600, margin: "2px 0 6px" }}>{it.q}</div>
            {it.order.map((i) => (
              <button key={i} className={`opt ${picked === undefined ? "" : i === it.a ? "right" : i === picked ? "wrong" : ""}`}
                disabled={picked !== undefined} onClick={() => setAns((s) => ({ ...s, [it.id]: i }))}>{it.o[i]}</button>
            ))}
            {picked !== undefined && <div className="why"><strong>{picked === it.a ? "Correct." : "Not quite."}</strong> {it.w}</div>}
          </div>
        );
      })}
      {finished && <p className="small" style={{ margin: "10px 0 0" }}>{score === 3 ? "Strong recall. New questions tomorrow." : "Worth a quick re-read of the lessons you missed. New questions tomorrow."}</p>}
    </div>
  );
}
