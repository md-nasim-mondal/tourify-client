import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/explore", "/destinations", "/planner", "/about", "/contact"],
        disallow: ["/dashboard/", "/api/", "/payment/"],
      },
    ],
  };
}
