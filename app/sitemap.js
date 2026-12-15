import { publicRoutes, siteUrl } from "./site-config.mjs";

export const dynamic = "force-static";
// Append Phase 5 route paths here once their static pages exist.
export default function sitemap() {
  return [...new Set(publicRoutes.map((path) => siteUrl(path)))].map((url) => ({ url }));
}
