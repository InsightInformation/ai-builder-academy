"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { api, sb } from "@/lib/client";
import type { Pack } from "@/lib/resources";

export default function Resources() {
  const router = useRouter();
  const [packs, setPacks] = useState<Pack[] | null>(null);
  const [err, setErr] = useState("");
  const [open, setOpen] = useState("prompts");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = (await sb()?.auth.getSession()) ?? { data: { session: null } };
      if (!data.session) return router.replace("/login");
      try { setPacks((await api<{ packs: Pack[] }>("/api/resources")).packs); } catch (e) { setErr((e as Error).message); }
    })();
  }, [router]);

  async function copy(text: string) {
    try { await navigator.clipboard.writeText(text); setCopied(text); setTimeout(() => setCopied(""), 1500); } catch {}
  }

  const pack = packs?.find((p) => p.id === open);
  return (
    <>
      <Header />
      <main className="band"><div className="wrap">
        <h1>Resources</h1>
        {err ? (
          <div className="lockcard"><p>{err}</p><Link className="btn red" href="/learn">Go to the course</Link></div>
        ) : !packs ? <p style={{ color: "var(--mute)" }}>Loading…</p> : (
          <>
            <div className="tabs" role="tablist" style={{ background: "var(--panel)", flexWrap: "wrap" }}>
              {packs.map((p) => <button key={p.id} role="tab" aria-selected={open === p.id} onClick={() => setOpen(p.id)}>{p.title}</button>)}
            </div>
            {pack && (
              <section className="respack">
                <p style={{ color: "var(--mute)" }}>{pack.intro} Print this page (Cmd/Ctrl + P) to save it as a PDF.</p>
                {pack.sections.map((s) => (
                  <div key={s.h}>
                    <h2>{s.h}</h2>
                    <div className="tw"><table className="restable"><tbody>
                      {s.rows.map(([a, b]) => (
                        <tr key={a + b}><th>{a}</th><td>{b}{pack.id === "prompts" && <button className="linkbtn" onClick={() => copy(b)}>{copied === b ? "Copied" : "Copy"}</button>}</td></tr>
                      ))}
                    </tbody></table></div>
                  </div>
                ))}
              </section>
            )}
          </>
        )}
      </div></main>
    </>
  );
}
