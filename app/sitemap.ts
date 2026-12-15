import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/start", "/about", "/gift", "/schools", "/guides", ...GUIDES.map((g) => `/guides/${g.slug}`), "/login", "/terms", "/privacy", "/refunds", "/refer", "/work", "/contact"].map((p) => ({
    url: `${SITE}${p}`,
    changeFrequency: (p ? (p.startsWith("/guides") ? "monthly" : "yearly") : "weekly") as "monthly" | "yearly" | "weekly",
    priority: p ? (p.startsWith("/guides") ? 0.7 : 0.4) : 1,
  }));
}
