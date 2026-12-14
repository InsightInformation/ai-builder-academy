import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/config";

export default function Legal({ title, children, dated = true }: { title: string; children: React.ReactNode; dated?: boolean }) {
  return (
    <>
      <Header />
      <main className="band legal">
        <div className="wrap">
          <h1>{title}</h1>
          {dated && <p className="small">Last updated {SITE.updated}</p>}
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
