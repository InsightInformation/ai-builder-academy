"use client";

import { useState } from "react";
import { LAUNCH_30 } from "@/lib/launch30";

// The 30-Day Business Launch checklist on the course home. Ticks are saved with the student's progress.
export default function Launch30({ done, onToggle, onOpen, canOpen }: {
  done: Record<string, true>;
  onToggle: (d: number) => void;
  onOpen: (m: number) => void;
  canOpen: (m: number) => boolean;
}) {
  const count = LAUNCH_30.filter((x) => done[x.d]).length;
  const today = LAUNCH_30.find((x) => !done[x.d]) ?? LAUNCH_30[LAUNCH_30.length - 1];
  const [all, setAll] = useState(false);
  const list = all ? LAUNCH_30 : LAUNCH_30.filter((x) => x.d >= today.d - 1 && x.d <= today.d + 3);

  return (
    <section className="l30" aria-label="30-Day Business Launch">
      <div className="l30-head">
        <div>
          <div className="small">Your 30-Day Business Launch</div>
          <h2>Day {today.d}: {today.t}</h2>
        </div>
        <div className="l30-count"><b>{count}</b>/30</div>
      </div>
      <div className="l30-bar"><i style={{ width: `${(count / 30) * 100}%` }} /></div>
      <p className="l30-today">{today.task}</p>
      <ul className="l30-list">
        {list.map((x) => (
          <li key={x.d} className={done[x.d] ? "is-done" : x.d === today.d ? "is-today" : ""}>
            <label>
              <input type="checkbox" checked={!!done[x.d]} onChange={() => onToggle(x.d)} />
              <span className="l30-d">Day {x.d}</span>
              <span className="l30-t">{x.t}</span>
            </label>
            {x.href ? <a className="l30-go" href={x.href}>Open</a>
              : x.m !== null && canOpen(x.m) ? <button className="l30-go" onClick={() => onOpen(x.m as number)}>Module {x.m}</button>
              : x.m !== null ? <span className="l30-lock">Module {x.m}</span> : null}
          </li>
        ))}
      </ul>
      <button className="l30-all" onClick={() => setAll((v) => !v)}>{all ? "Show less" : "See all 30 days"}</button>
      <p className="small l30-fine">About an hour a day. Go faster or slower; the plan moves with you.</p>
    </section>
  );
}
