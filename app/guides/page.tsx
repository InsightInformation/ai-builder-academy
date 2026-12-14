import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GUIDES } from "@/lib/guides";

export const metadata = {
  title: "Free guides: build software with AI",
  description: "Free, plain-English guides to building apps and websites with AI, from your first page to a launched product.",
  alternates: { canonical: "/guides" },
};

export default function Guides() {
  return (
    <>
      <Header />
      <main className="band legal">
        <div className="wrap">
          <h1>Free guides</h1>
          <p>Plain-English guides to building real software with AI. No coding background needed.</p>
          <ul>
            {GUIDES.map((g) => (
              <li key={g.slug} style={{ marginBottom: 14 }}>
                <Link href={`/guides/${g.slug}`}><strong>{g.title}</strong></Link>
                <div className="small">{g.description}</div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
