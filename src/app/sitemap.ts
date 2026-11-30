import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";

// Hanya halaman publik. Halaman dinamis (mis. blog/[slug]) bisa di-fetch lalu di-map di sini.
const PUBLIC_ROUTES = [ROUTES.home];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    changeFrequency: "weekly",
    priority: route === ROUTES.home ? 1 : 0.8,
  }));
}
