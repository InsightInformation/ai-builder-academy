import type { MetadataRoute } from "next";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/gift", "/login", "/terms", "/privacy", "/refunds", "/contact"].map((p) => ({
    url: `${SITE}${p}`,
    changeFrequency: p ? "yearly" : "weekly",
    priority: p ? 0.4 : 1,
  }));
}
