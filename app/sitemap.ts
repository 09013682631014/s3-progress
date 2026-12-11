import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return ["", "/about", "/doctoral-journey", "/research", "/berita", "/artikel", "/pengumuman", "/aplikasi", "/publications", "/contact", "/privacy-policy", "/terms-of-use", "/research-ethics"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
  }));
}
