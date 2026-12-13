"use client";

import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/client";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = ["Explain this lesson more simply", "Give me a real-world example", "I'm stuck on the exercise", "What should I do if I get an error?"];

// Minimal, safe formatting: paragraphs, bullet lines and `code`.
function Formatted({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n{2,}/).map((block, i) => {
        const lines = block.split("\n");
        const isList = lines.every((l) => /^\s*([-*•]|\d+\.)\s/.test(l));
        const inline = (s: string) => s.replace(/^#{1,6}\s+/, "").split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|_[^_\s][^_]*_)/g).map((part, j) =>
          part.length > 1 && part.startsWith("`") && part.endsWith("`") ? <code key={j}>{part.slice(1, -1)}</code>
            : part.length > 4 && part.startsWith("**") && part.endsWith("**") ? <b key={j}>{part.slice(2, -2)}</b>
            : part.length > 2 && ((part.startsWith("*") && part.endsWith("*")) || (part.startsWith("_") && part.endsWith("_"))) ? <em key={j}>{part.slice(1, -1)}</em> : part);
        return isList
          ? <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\s*([-*•]|\d+\.)\s/, ""))}</li>)}</ul>
          : <p key={i}>{lines.map((l, j) => <span key={j}>{inline(l)}{j < lines.length - 1 && <br />}</span>)}</p>;
      })}
    </>
  );
}

export default function Tutor({ lesson, title }: { lesson: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const end = useRef<HTMLDivElement>(null);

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
        {!msgs.length && (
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
      <form onSubmit={(e) => { e.preventDefault(); ask(input); }}>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={2} maxLength={1500} placeholder="Ask a question, or paste an error…"
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input); } }} />
        <button className="btn red" disabled={busy || !input.trim()}>Ask</button>
      </form>
      <p className="small tfoot">AI answers can be wrong; check them against the lesson.{remaining !== null && ` ${remaining} questions left today.`} Never paste passwords or secret keys.</p>
    </section>
  );
}
