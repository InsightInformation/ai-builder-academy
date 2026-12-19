import SaleBanner from "@/components/SaleBanner";
import JsonLd from "@/components/JsonLd";
import RefCapture from "@/components/RefCapture";
import type { Metadata } from "next";
import "./globals.css";
import AuthRedirect from "@/components/AuthRedirect";
import Tracking from "@/components/Tracking";
import { Analytics } from "@vercel/analytics/next";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";
const DESC =
  "Learn to build and sell real software with AI, starting from zero. Launch apps with logins, payments and AI features in six weeks, and earn a verifiable certificate.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "AI Builder Academy — Turn your idea into real software", template: "%s · AI Builder Academy" },
  openGraph: { type: "website", siteName: "AI Builder Academy", url: SITE, title: "AI Builder Academy — Turn your idea into real software", description: DESC },
  twitter: { card: "summary_large_image", title: "AI Builder Academy — Turn your idea into real software", description: DESC },
  description: DESC,
  other: { "facebook-domain-verification": "02tbwmxiomy98h6kwouvhw4ghychvb", "msvalidate.01": "ECB709E479D14A11B8FB05588AE99CC7" },
};

export const viewport = { themeColor: "#fafaf8", colorScheme: "light" as const };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "AI Builder Academy",
          alternateName: "aibuilderacademy.app",
          description: "An independent, self-paced online course that teaches beginners to build and launch real software with AI coding tools.",
          url: SITE,
          logo: `${SITE}/aiba-logo-512.png`,
          email: "hello@aibuilderacademy.app",
          sameAs: ["https://www.youtube.com/@aibuilderacademyapp", "https://www.instagram.com/aibuilderacademy", "https://www.facebook.com/profile.php?id=1553406144513127"],
        }} />
        <SaleBanner />
        <RefCapture />
        <AuthRedirect />
        {children}
        <Tracking />
        <Analytics />
      </body>
    </html>
  );
}
