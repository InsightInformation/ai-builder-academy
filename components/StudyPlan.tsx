"use client";

import { useState } from "react";

// A concrete study plan (days, time, length) plus an if-then plan for the most likely obstacle.
// Research on online courses: writing a specific plan and an if-then backup measurably raises completion.
export type Plan = { days: number[]; time: string; minutes: number; obstacle: string; ifThen: string };

const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ICS_DAY = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

function nextStart(p: Plan) {
  const [hh, mm] = p.time.split(":").map(Number);
  const d = new Date();
  for (let i = 0; i < 8; i++) {
    const c = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i, hh, mm);
    if (p.days.includes(c.getDay()) && c > d) return c;
  }
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, hh, mm);
}

const pad = (n: number) => String(n).padStart(2, "0");
const icsTime = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

// Weekly repeating calendar event in the student's local time.
function downloadIcs(p: Plan, url: string) {
  const start = nextStart(p);
  const end = new Date(start.getTime() + p.minutes * 60000);
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//AI Builder Academy//Study plan//EN", "BEGIN:VEVENT",
    `UID:study-${Date.now()}@aibuilderacademy.app`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART:${icsTime(start)}`, `DTEND:${icsTime(end)}`,
    `RRULE:FREQ=WEEKLY;BYDAY=${p.days.map((d) => ICS_DAY[d]).join(",")}`,
    "SUMMARY:AI Builder Academy study session",
    `DESCRIPTION:Next lesson: ${url}\\nIf ${p.obstacle.replace(/[,;\n\r]/g, " ")}\\, then ${p.ifThen.replace(/[,;\n\r]/g, " ")}.`,
    `URL:${url}`,
    "BEGIN:VALARM", "TRIGGER:-PT15M", "ACTION:DISPLAY", "DESCRIPTION:Study session in 15 minutes", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "ai-builder-academy-study-plan.ics";
  a.click();
  URL.revokeObjectURL(a.href);
}

export default function StudyPlan({ plan, onSave }: { plan?: Plan; onSave: (p: Plan) => void }) {
  const [editing, setEditing] = useState(!plan);
  const [days, setDays] = useState<number[]>(plan?.days ?? [1, 3, 6]);
  const [time, setTime] = useState(plan?.time ?? "19:00");
  const [minutes, setMinutes] = useState(plan?.minutes ?? 60);
  const [obstacle, setObstacle] = useState(plan?.obstacle ?? "");
  const [ifThen, setIfThen] = useState(plan?.ifThen ?? "");
  const url = typeof window !== "undefined" ? `${window.location.origin}/learn` : "/learn";
  const weekly = Math.round((days.length * minutes) / 60 * 10) / 10;

  if (plan && !editing) {
    return (
      <div className="plancard">
        <div>
          <div className="small">Your study plan</div>
          <strong>{plan.days.map((d) => DAY[d]).join(", ")} at {plan.time} · {plan.minutes} min</strong>
          <div className="small">If {plan.obstacle}, then {plan.ifThen}.</div>
        </div>
        <div className="planbtns">
          <button className="btn ghost" onClick={() => downloadIcs(plan, url)}>Add to calendar</button>
          <button className="linkbtn" onClick={() => setEditing(true)}>Edit</button>
        </div>
      </div>
    );
  }

  const ok = days.length > 0 && obstacle.trim().length > 2 && ifThen.trim().length > 2;
  return (
    <div className="planform">
      <div className="offer-kicker">Step 1 · 2 minutes</div>
      <h2>Make your study plan</h2>
      <p className="small" style={{ fontSize: 15 }}>Students who write down when they'll study, and what they'll do when life gets in the way, are far more likely to finish. Set yours now.</p>
      <label className="pflabel">Which days?</label>
      <div className="daychips">
        {DAY.map((d, i) => (
          <button key={d} type="button" aria-pressed={days.includes(i)} className={days.includes(i) ? "on" : ""}
            onClick={() => setDays((x) => (x.includes(i) ? x.filter((y) => y !== i) : [...x, i].sort()))}>{d}</button>
        ))}
      </div>
      <div className="pfrow">
        <label className="pflabel">Start time<input type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
        <label className="pflabel">Session length
          <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {[30, 45, 60, 90, 120].map((m) => <option key={m} value={m}>{m} minutes</option>)}
          </select>
        </label>
      </div>
      <p className="small">That's about <b>{weekly} hours a week</b>. Most students finish in about six weeks at 5 hours a week.</p>
      <label className="pflabel">What's most likely to get in the way?
        <input placeholder="e.g. I'm tired after work" value={obstacle} onChange={(e) => setObstacle(e.target.value)} maxLength={120} />
      </label>
      <label className="pflabel">If that happens, I will…
        <input placeholder="e.g. do one 15-minute lesson instead of skipping" value={ifThen} onChange={(e) => setIfThen(e.target.value)} maxLength={120} />
      </label>
      <div className="offer-row" style={{ marginTop: 14 }}>
        <button className="btn red" disabled={!ok} onClick={() => { onSave({ days, time, minutes, obstacle: obstacle.trim(), ifThen: ifThen.trim() }); setEditing(false); }}>Save my plan</button>
        {plan && <button className="linkbtn" onClick={() => setEditing(false)}>Cancel</button>}
      </div>
    </div>
  );
}
