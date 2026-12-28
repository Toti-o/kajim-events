import type { MetadataRoute } from "next";

const routes = [
  "",
  "/services",
  "/work",
  "/studio",
  "/reviews",
  "/about",
  "/contact",
  "/quote",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://kajimevents.com";
  return ["en", "sw"].flatMap((locale) =>
    routes.map((r) => ({
      url: `${base}/${locale}${r}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : 0.8,
    }))
  );
}