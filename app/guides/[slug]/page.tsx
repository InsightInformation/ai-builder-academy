import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideBody from "@/components/GuideBody";
import JsonLd from "@/components/JsonLd";
import { GUIDES } from "@/lib/guides";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) return {};
  return { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { title: g.title, description: g.description, url: `${SITE}/guides/${g.slug}`, type: "article" } };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, url: `${SITE}/guides/${g.slug}`, author: { "@type": "Organization", name: "AI Builder Academy", url: SITE }, publisher: { "@type": "Organization", name: "AI Builder Academy", logo: { "@type": "ImageObject", url: `${SITE}/aiba-logo-512.png` } } }} />
      <Header />
      <main className="band legal">
        <div className="wrap">
          <p className="small"><Link href="/guides">Free guides</Link> · {g.minutes} min read</p>
          <h1>{g.title}</h1>
          <GuideBody body={g.body} />
          <div className="upsell" style={{ marginTop: 32 }}>
            <div><strong>Try it free: publish your first page today</strong><div className="small">Module 0 of AI Builder Academy walks you through it step by step, in under an hour. No coding background needed.</div></div>
            <Link className="btn red" href="/learn">Start Module 0 free</Link>
          </div>
          <h2>More free guides</h2>
          <ul>{others.map((o) => <li key={o.slug}><Link href={`/guides/${o.slug}`}>{o.title}</Link></li>)}</ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
