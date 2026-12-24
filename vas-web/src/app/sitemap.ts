import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = businessConfig.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const routes = [
    { path: "", priority: 1.0 },
    { path: "/invisible-grills", priority: 0.95 },
    { path: "/sports-nets", priority: 0.95 },
    { path: "/safety-nets", priority: 0.85 },
    { path: "/cloth-drying-hangers", priority: 0.85 },
    { path: "/projects", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.9 },
    { path: "/privacy-policy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.priority >= 0.85 ? "weekly" : "monthly",
    priority: route.priority,
  }));
}
