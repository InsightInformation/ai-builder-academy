import type { Metadata } from "next";
import ConfidentLanding from "@/components/ConfidentLanding";

// Ad and poster landing page. Capability claims only, no income promises.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Build your first app with AI in 5 minutes",
  description: "Start free. Build a working app in your first 5 minutes, no coding experience needed.",
  alternates: { canonical: "/free" },
  robots: { index: false },
};

const BASE = "/learn?start=1&utm_source=ads&utm_medium=free";

export default async function Free({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  // Each poster's QR code adds ?p=<poster>; pass it on so analytics show which poster brought the visitor.
  const p = (await searchParams).p;
  const go = p && /^[a-z0-9-]{1,24}$/.test(p) ? `${BASE}&utm_content=${p}` : BASE;
  return (
    <ConfidentLanding
      h1={<>Build your first app in the next 5&nbsp;minutes.</>}
      sub="No coding experience needed. Then keep going: the course shows you how to build websites, apps and live payments, and turn them into a business."
      from="/free"
      go={go}
    />
  );
}
