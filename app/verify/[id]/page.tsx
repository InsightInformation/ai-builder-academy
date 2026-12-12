import Header from "@/components/Header";
import Certificate from "@/components/Certificate";
import { admin } from "@/lib/server";

export const dynamic = "force-dynamic";
export const metadata = { title: "Verify a certificate — AI Builder Academy" };

export default async function Verify({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const clean = id.toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 20);
  let cert: { id: string; name: string; issued_on: string } | null = null;
  try {
    const { data } = await admin().from("certificates").select("id,name,issued_on").eq("id", clean).maybeSingle();
    cert = data;
  } catch {
    cert = null;
  }
  return (
    <>
      <Header />
      <div className="band"><div className="wrap certwrap">
        {cert ? (
          <>
            <div className="banner pass"><strong>Verified.</strong> This certificate was issued by AI Builder Academy to {cert.name}.</div>
            <Certificate name={cert.name} date={cert.issued_on} id={cert.id} />
          </>
        ) : (
          <div className="banner fail"><strong>Not found.</strong> No certificate matches ID {clean || "(blank)"}.</div>
        )}
      </div></div>
    </>
  );
}
