import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://tochigi-sauna-neppakyoukai.jp";

  const pages = [
    "/",
    "/company",
    "/privacy",
    "/terms",
  ];

  return pages.map((path) => ({
    url: `${base}${path}`,
    priority: path === "/" ? 1.0 : 0.8,
  }));
}