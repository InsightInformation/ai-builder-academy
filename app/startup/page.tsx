import type { Metadata } from "next";
import ConfidentLanding from "@/components/ConfidentLanding";

// Ad landing page: build and launch your own product. Capability claims only, no income promises.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Build your own app with AI, even if you've never coded",
  description: "Tell AI what to build. Short lessons show you exactly how, until your product is live and taking payments.",
  alternates: { canonical: "/startup" },
  robots: { index: false },
};

export default function Startup() {
  return (
    <ConfidentLanding
      h1={<>Build a real online business with&nbsp;AI.</>}
      sub="Once you understand how to use AI, the potential is limitless. We teach you how to use AI to build businesses: websites, apps and live payments, step by step, even with no coding background."
      from="/startup"
      go="/learn?start=1&utm_source=ads&utm_medium=startup"
    />
  );
}
