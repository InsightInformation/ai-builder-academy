"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { api, sb } from "@/lib/client";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = ["Explain this lesson more simply", "Give me a real-world example", "I'm stuck on the exercise", "What should I do if I get an error?"];

// Minimal, safe formatting: paragraphs, bullet and numbered lists, **bold**, *italics* and `code`.
const BULLET = /^\s*[-*•]\s+/;
const NUMBER = /^\s*\d+[.)]\s+/;
function inline(s: string) {
  return s.replace(/^#{1,6}\s+/, "").split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g).map((part, j) =>
    part.length > 1 && part.startsWith("`") && part.endsWith("`") ? <code key={j}>{part.slice(1, -1)}</code>
      : part.length > 4 && part.startsWith("**") && part.endsWith("**") ? <b key={j}>{part.slice(2, -2)}</b>
      : part.length > 2 && part.startsWith("*") && part.endsWith("*") ? <em key={j}>{part.slice(1, -1)}</em> : part);
}
function Formatted({ text }: { text: string }) {
  // Group consecutive lines into paragraphs, bullet lists and numbered lists.
  type G = { kind: "p" | "ul" | "ol"; lines: string[] };
  const groups: G[] = [];
  for (const raw of text.split("\n")) {
    if (!raw.trim()) { groups.push({ kind: "p", lines: [] }); continue; }
    const kind: G["kind"] = BULLET.test(raw) ? "ul" : NUMBER.test(raw) ? "ol" : "p";
    const last = groups[groups.length - 1];
    if (last && last.kind === kind && (kind !== "p" || last.lines.length)) last.lines.push(raw);
    else groups.push({ kind, lines: [raw] });
  }
  return (
    <>
      {groups.filter((g) => g.lines.length).map((g, i) =>
        g.kind === "ul" ? <ul key={i}>{g.lines.map((l, j) => <li key={j}>{inline(l.replace(BULLET, ""))}</li>)}</ul>
          : g.kind === "ol" ? <ol key={i}>{g.lines.map((l, j) => <li key={j}>{inline(l.replace(NUMBER, ""))}</li>)}</ol>
          : <p key={i}>{g.lines.map((l, j) => <span key={j}>{inline(l)}{j < g.lines.length - 1 && <br />}</span>)}</p>)}
    </>
  );
}

export default function Tutor({ lesson, title, guest, openSignal }: { lesson: string; title: string; guest?: boolean; openSignal?: number }) {
  const [open, setOpen] = useState(false);
  // "Stuck on this step?" opens the tutor.
  useEffect(() => { if (openSignal) setOpen(true); }, [openSignal]);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const end = useRef<HTMLDivElement>(null);
  // Age group: asked once, saved on the account. "teen" gets extra tutor safeguards; under 13 can't use the tutor.
  const [age, setAge] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    if (!open || age !== undefined || guest) return;
    sb()?.auth.getUser().then(({ data }) => setAge((data.user?.user_metadata?.age_group as string) || null)).catch(() => setAge(null));
  }, [open, age]);
  async function chooseAge(group: "adult" | "teen" | "child") {
    setErr("");
    const { error } = (await sb()?.auth.updateUser({ data: { age_group: group } })) ?? { error: null };
    if (error) return setErr("Couldn't save that. Try again in a moment.");
    setAge(group);
  }

  // New lesson, new conversation.
  useEffect(() => { setMsgs([]); setErr(""); }, [lesson]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, busy]);

  async function ask(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    const next = [...msgs, { role: "user" as const, content: question }];
    setMsgs(next); setInput(""); setBusy(true); setErr("");
    try {
      const r = await api<{ answer: string; remaining: number }>("/api/tutor", { lesson, messages: next });
      setMsgs([...next, { role: "assistant", content: r.answer }]);
      setRemaining(r.remaining);
    } catch (e) {
      setErr((e as Error).message);
      setMsgs(msgs);
      setInput(question);
    }
    setBusy(false);
  }

  if (!open) {
    return <button className="tutorfab" onClick={() => setOpen(true)} aria-label="Ask the AI tutor"><span className="tdot" />Ask the tutor</button>;
  }

  return (
    <section className="tutor" aria-label="AI tutor">
      <header>
        <div><strong>AI tutor</strong><div className="small">Questions about “{title}”</div></div>
        <button className="linkbtn" onClick={() => setOpen(false)} aria-label="Close tutor">Close</button>
      </header>
      <div className="tmsgs">
        {guest && (
          <div className="tempty">
            <p><strong>The AI tutor comes with a free account.</strong></p>
            <p className="small">It knows this lesson and walks you through anything you&apos;re stuck on, one step at a time. Your progress so far comes with you.</p>
            <Link className="btn red" href="/login">Create free account</Link>
          </div>
        )}
        {!guest && age === null && (
          <div className="tempty">
            <p><strong>Before you start: how old are you?</strong></p>
            <p className="small">We ask once so the tutor can give you the right setup steps and keep things appropriate.</p>
            <div className="tstarters">
              <button onClick={() => chooseAge("adult")}>18 or older</button>
              <button onClick={() => chooseAge("teen")}>13 to 17</button>
              <button onClick={() => chooseAge("child")}>Under 13</button>
            </div>
          </div>
        )}
        {age === "child" && <p className="small">The AI tutor is for students 13 and older. Ask a parent, guardian or teacher to help with the lesson instead. <button className="linkbtn" onClick={() => setAge(null)}>Picked the wrong age group?</button></p>}
        {age && age !== "child" && !msgs.length && (
          <div className="tempty">
            <p className="small">Ask anything about this lesson. The tutor knows what's on this page and explains it step by step.</p>
            <div className="tstarters">{STARTERS.map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`tmsg ${m.role}`}>{m.role === "assistant" ? <Formatted text={m.content} /> : m.content}</div>
        ))}
        {busy && <div className="tmsg assistant"><span className="spin" />Thinking…</div>}
        {err && <p className="err" role="alert">{err}</p>}
        <div ref={end} />
      </div>
      {!guest && age && age !== "child" && <form onSubmit={(e) => { e.preventDefault(); ask(input); }}>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={2} maxLength={1500} placeholder="Ask a question, or paste an error…"
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input); } }} />
        <button className="btn red" disabled={busy || !input.trim()}>Ask</button>
      </form>}
      <p className="small tfoot">You&apos;re chatting with an AI, not a person. AI answers can be wrong; check them against the lesson.{remaining !== null && ` ${remaining} questions left today.`} Never paste passwords or secret keys.</p>
    </section>
  );
}
