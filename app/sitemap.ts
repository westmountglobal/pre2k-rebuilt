export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { getAllCars } from "@/lib/cars";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/drops",
    "/europe",
    "/asia",
    "/north-america",
    "/wallpapers",
    "/market",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE.url}${route}`,
      lastModified: new Date("2026-12-25"),
    })),
    ...getAllCars().map((car) => ({
      url: `${SITE.url}/cars/${car.slug}`,
      lastModified: new Date("2026-12-25"),
    })),
  ];
}
