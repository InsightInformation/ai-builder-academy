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
      h1={<>Launch your online business with AI in 30&nbsp;days.</>}
      sub="The 30-Day Business Launch: a daily, step-by-step plan from your idea to your first customers. Websites, apps and live payments, even with no coding background."
      from="/startup"
      go="/learn?start=1&utm_source=ads&utm_medium=startup"
    />
  );
}
