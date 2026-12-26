import type { Metadata } from "next";
import { headers } from "next/headers";
import ConfidentLanding from "@/components/ConfidentLanding";
import { REGION, REGIONAL, regionOf } from "@/lib/region";

// Landing page for the international ad test (Philippines, Malaysia, South Africa, Kenya).
// Visitors in those countries see the regional price; everyone else sees the normal offer.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Build your own app with AI, even if you've never coded",
  description: "Tell AI what to build. Short lessons show you exactly how, until your product is live and taking payments.",
  alternates: { canonical: "/global" },
  robots: { index: false },
};

export default async function Global() {
  const code = regionOf((await headers()).get("x-vercel-ip-country"));
  const regional = code ? { name: REGION[code], price: REGIONAL.label } : undefined;
  return (
    <ConfidentLanding
      h1={<>Build your own app. Even if you&apos;ve never&nbsp;coded.</>}
      sub={regional
        ? `You tell AI what to build. We show you exactly how, step by step, until your product is live and taking payments, right from ${regional.name}. Sell to customers anywhere in the world.`
        : "You tell AI what to build. We show you exactly how, step by step, until your product is live and taking payments."}
      from="/global"
      go="/learn?start=1&utm_source=ads&utm_medium=global"
      regional={regional}
    />
  );
}
