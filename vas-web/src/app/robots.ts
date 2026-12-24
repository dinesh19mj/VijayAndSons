import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = businessConfig.siteUrl.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/offline"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
