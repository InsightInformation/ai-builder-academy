"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Certificate from "@/components/Certificate";
import { api, sb } from "@/lib/client";

type Cert = { id: string; name: string; issued_on: string };

// Opens LinkedIn's "Add licence or certification" form, pre-filled.
function linkedIn(c: Cert) {
  const [y, m] = c.issued_on.split("-");
  const q = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: "AI Software Development (Certificate of Completion)",
    organizationName: "AI Builder Academy",
    issueYear: y,
    issueMonth: String(Number(m)),
    certUrl: `${typeof window !== "undefined" ? window.location.origin : ""}/verify/${c.id}`,
    certId: c.id,
  });
  return `https://www.linkedin.com/profile/add?${q.toString()}`;
}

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
            <div className="certactions">
              <button className="btn red" onClick={() => window.print()}>Download PDF</button>
              <a className="btn ghost" target="_blank" rel="noopener noreferrer" href={linkedIn(cert)}>Add to LinkedIn</a>
            </div>
            <div className="printcert"><Certificate name={cert.name} date={cert.issued_on} id={cert.id} /></div>
            <p className="small" style={{ marginTop: 10 }}>{note || "Download it as a PDF (choose \"Save as PDF\" in the print window), add it to LinkedIn, or share the verification link on your résumé."}</p>
          </>
        )}
      </div></div>
    </>
  );
}
