export const PRODUCTION_ORIGIN = "https://www.srivishnuwasherpro.in";

export function siteOrigin(value = process.env.NEXT_PUBLIC_SITE_URL) {
  try {
    const url = new URL(value || PRODUCTION_ORIGIN);
    // A misconfigured preview build must never publish preview canonicals.
    if (url.protocol !== "https:" || url.hostname !== "www.srivishnuwasherpro.in" || url.username || url.password || url.port) return PRODUCTION_ORIGIN;
    return PRODUCTION_ORIGIN;
  } catch {
    return PRODUCTION_ORIGIN;
  }
}

export function siteUrl(path = "/") {
  const clean = `/${String(path).split(/[?#]/, 1)[0].replace(/^\/+|\/+$/g, "")}`;
  return siteOrigin() + (clean === "/" ? "/" : `${clean}/`);
}

export function assetUrl(path) {
  return `${siteOrigin()}/${String(path).replace(/^\/+/, "")}`;
}

export const publicRoutes = Object.freeze([
  "/", "/about/", "/services/", "/areas/", "/reviews/", "/faq/", "/book/", "/contact/", "/privacy/", "/warranty/", "/service-terms/",
]);
