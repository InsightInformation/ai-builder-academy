import type { Metadata } from "next";
import "./globals.css";
import AuthRedirect from "@/components/AuthRedirect";

export const metadata: Metadata = {
  title: "AI Builder Academy — Turn your idea into real software",
  description:
    "Learn to build and launch real software with AI, starting from zero. Short plain-English lessons, step-by-step screenshots, unit tests and a verifiable certificate.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthRedirect />
        {children}
      </body>
    </html>
  );
}
