import { publicRoutes, siteUrl } from "./site-config.mjs";
import { landingRoutes } from "./landing-data.mjs";

export const dynamic = "force-static";
export default function sitemap() {
  return [...new Set([...publicRoutes, ...landingRoutes].map((path) => siteUrl(path)))].map((url) => ({ url }));
}
