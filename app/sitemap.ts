import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const routes = [
  "",
  "/credit-application",
  "/kr",
  "/kr/credit-application",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route.includes("credit-application") ? "monthly" : "weekly",
    priority: route === "" || route === "/kr" ? 1 : 0.6,
  }));
}
