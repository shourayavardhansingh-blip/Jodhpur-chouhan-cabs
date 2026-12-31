import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { destinationsData } from "@/data/destinationsData";
import { tourPackagesData } from "@/data/tourPackagesData";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/fleet",
    "/destinations",
    "/tours",
    "/gallery",
    "/reviews",
    "/contact",
    "/book",
    "/legal/privacy",
    "/legal/terms",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route === "/book" ? 0.9 : 0.8,
  }));

  const destinationRoutes = destinationsData.map((d) => ({
    url: `${siteConfig.url}/destinations/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const tourRoutes = tourPackagesData.map((t) => ({
    url: `${siteConfig.url}/tours/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...destinationRoutes, ...tourRoutes];
}
