import type { MetadataRoute } from "next";

// Set NEXT_PUBLIC_SITE_URL to the approved canonical production origin before deployment.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const paths = ["", "/about", "/events", "/membership", "/volunteering", "/projects", "/resources", "/contact", "/faq", "/privacy"];
  return paths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
