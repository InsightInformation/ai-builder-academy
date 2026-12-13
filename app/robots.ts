import type { MetadataRoute } from "next";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aibuilderacademy.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/learn", "/certificate", "/resources"] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
