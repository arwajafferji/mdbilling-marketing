import type { MetadataRoute } from "next";

const BASE_URL = "https://www.mdbillinghouston.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/rla-calculator", "/rla-calculator/"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
