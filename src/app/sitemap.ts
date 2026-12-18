import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://tourify.example";
  const now = new Date();
  return ["", "/explore", "/destinations", "/planner", "/about", "/contact"].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: now,
      changeFrequency: route === "" || route === "/explore" ? "daily" : "weekly",
      priority: route === "" ? 1 : 0.8,
    })
  );
}
