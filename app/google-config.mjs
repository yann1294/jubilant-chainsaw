export const analyticsEnabled = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true";
export const gaMeasurementId = /^G-[A-Z0-9]{4,20}$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "")
  ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID.trim() : "";

export const googleSiteVerification = /^[A-Za-z0-9_-]+$/.test(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || "")
  ? process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.trim() : "";

export function validatedGoogleUrl(value, kind) {
  if (!value) return "";
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port) return "";
    const googleMaps = ["www.google.com", "google.com", "maps.google.com"].includes(url.hostname) && (url.pathname === "/maps" || url.pathname.startsWith("/maps/"));
    const shortMaps = url.hostname === "maps.app.goo.gl" && url.pathname.length > 1;
    const gPage = url.hostname === "g.page" && url.pathname.length > 1;
    const writeReview = url.hostname === "search.google.com" && url.pathname === "/local/writereview";
    if (kind === "profile" && !(googleMaps || shortMaps || gPage)) return "";
    if (kind === "review" && !(googleMaps || shortMaps || gPage || writeReview)) return "";
    if (!url.pathname || url.pathname === "/") return "";
    return url.href;
  } catch { return ""; }
}

export const googleBusinessUrl = validatedGoogleUrl(process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL, "profile");
export const googleReviewUrl = validatedGoogleUrl(process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL, "review");
