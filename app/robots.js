import { assetUrl } from "./site-config.mjs";

export const dynamic = "force-static";
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: assetUrl("/sitemap.xml") };
}
