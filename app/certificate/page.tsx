"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Certificate from "@/components/Certificate";
import { api, sb } from "@/lib/client";

type Cert = { id: string; name: string; issued_on: string };

export default function CertificatePage() {
  const router = useRouter();
  const [cert, setCert] = useState<Cert | null | undefined>(undefined);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    (async () => {
      const client = sb();
      if (!client) return setCert(null);
      const { data: s } = await client.auth.getSession();
      if (!s.session) return router.replace("/login");
      const res = await api<{ certificate: Cert | null }>("/api/course").catch(() => ({ certificate: null }));
      setCert(res.certificate);
      if (res.certificate) setName(res.certificate.name);
    })();
  }, [router]);

  async function saveName() {
    try {
      const { certificate } = await api<{ certificate: Cert }>("/api/certificate", { name });
      setCert(certificate);
      setNote("Name updated.");
    } catch (e) {
      setNote((e as Error).message);
    }
  }

  async function copyLink() {
    if (!cert) return;
    const url = `${window.location.origin}/verify/${cert.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setNote("Verification link copied.");
    } catch {
      setNote(url);
    }
  }

  return (
    <>
      <Header />
      <div className="band"><div className="wrap certwrap">
        {cert === undefined ? (
          <p style={{ color: "var(--mute)" }}>Loading…</p>
        ) : !cert ? (
          <>
            <h1>Your certificate</h1>
            <p style={{ color: "var(--mute)" }}>Pass all 11 unit tests to unlock your certificate.</p>
            <Link className="btn red" href="/learn">Continue learning</Link>
          </>
        ) : (
          <>
            <h1>Congratulations. You&apos;re certified.</h1>
            <div className="field">
              <input id="certName" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} aria-label="Name on certificate" />
              <button className="btn" onClick={saveName}>Update name</button>
              <button className="btn ghost" onClick={copyLink}>Copy verification link</button>
            </div>
            <Certificate name={cert.name} date={cert.issued_on} id={cert.id} />
            <p className="small" style={{ marginTop: 10 }}>{note || "Share your verification link on LinkedIn or a résumé. Take a screenshot to post the certificate."}</p>
          </>
        )}
      </div></div>
    </>
  );
}
