import { analyticsEnabled, gaMeasurementId } from "./google-config.mjs";
import { publicRoutes, siteOrigin, siteUrl } from "./site-config.mjs";
import { pages } from "./seo.mjs";
import { serviceAreas } from "./facts.mjs";
import { publishedServices, publishedLocations, landingRoutes } from "./landing-data.mjs";

export const CONSENT_KEY = "sv-analytics";
const brands = new Set(["LG", "Samsung", "IFB", "Bosch", "Siemens", "Whirlpool", "Haier", "Other"]);
const placements = new Set(["header", "hero", "mobile_bar", "footer", "contact", "booking_form", "service_card", "area_chip", "brand_card", "reviews", "site", "service_page", "area_page", "related_service"]);
const errors = new Set(["required", "date", "window", "rejected", "uncertain"]);
const events = new Set(["click_call", "click_whatsapp", "booking_start", "booking_request_accepted", "booking_error", "select_service", "select_area", "select_brand", "language_switch", "click_google_reviews", "click_google_business_profile", "view_service", "view_service_area", "click_service_booking", "click_area_booking", "click_related_service"]);

export function safeEventParameters(name, input = {}) {
  if (!events.has(name)) return null;
  const params = { placement: placements.has(input.placement) ? input.placement : "site" };
  if (["view_service", "click_service_booking", "click_related_service"].includes(name)) {
    if (!publishedServices.some((item) => item.slug === input.service_slug)) return null;
    params.service_slug = input.service_slug;
  }
  if (["view_service_area", "click_area_booking"].includes(name)) {
    if (!publishedLocations.some((item) => item.slug === input.area_slug)) return null;
    params.area_slug = input.area_slug;
  }
  if (name === "select_service") {
    if (!Number.isInteger(input.service_index) || input.service_index < 0 || input.service_index > 5) return null;
    params.service_index = input.service_index;
  }
  if (name === "select_area") {
    if (!serviceAreas.includes(input.area)) return null;
    params.area = input.area;
  }
  if (name === "select_brand") {
    if (!brands.has(input.brand)) return null;
    params.brand = input.brand;
  }
  if (name === "language_switch") {
    if (!new Set(["en", "ta"]).has(input.language)) return null;
    params.language = input.language;
  }
  if (name === "booking_error") {
    if (!errors.has(input.error_type)) return null;
    params.error_type = input.error_type;
  }
  return params;
}

export function createBookingAttemptTracker(emit = trackEvent) {
  let started = false;
  return {
    start(placement = "booking_form") {
      if (started) return false;
      started = true;
      emit("booking_start", { placement });
      return true;
    },
    finish() { started = false; },
  };
}

export function trackBookingOutcome(outcome, placement = "booking_form", emit = trackEvent) {
  if (outcome === "accepted") emit("booking_request_accepted", { placement });
  else if (outcome === "rejected" || outcome === "uncertain") emit("booking_error", { error_type: outcome, placement });
}

function removeGaCookies(win) {
  const names = win.document.cookie.split(";").map((item) => item.trim().split("=")[0]).filter((name) => /^_ga(?:_|$)/.test(name));
  for (const name of names) {
    for (const domain of ["", "; domain=www.srivishnuwasherpro.in", "; domain=.srivishnuwasherpro.in"]) {
      win.document.cookie = `${name}=; Max-Age=0; path=/${domain}; SameSite=Lax`;
    }
  }
}

export function createAnalyticsRuntime({ win, enabled = analyticsEnabled, measurementId = gaMeasurementId, send, reload } = {}) {
  let initialized = false;
  let lastPage = "";
  let currentPath = "/";
  const idValid = /^G-[A-Z0-9]{4,20}$/.test(measurementId || "");
  const eligible = () => Boolean(win && enabled && idValid && win.location.hostname === "www.srivishnuwasherpro.in" && win.location.protocol === "https:");
  const choice = () => {
    try { const value = win?.localStorage.getItem(CONSENT_KEY); return value === "yes" || value === "no" ? value : null; }
    catch { return null; }
  };
  const call = (...args) => { if (send) send(...args); else win.gtag(...args); };
  const allowed = () => eligible() && initialized && choice() === "yes";
  const knownRoutes = [...publicRoutes, ...landingRoutes];
  const pageLocation = (path) => siteUrl(knownRoutes.includes(path) ? path : "/");
  const pageTitle = (path) => pages[path]?.[0] || publishedServices.find((item) => `/services/${item.slug}/` === path)?.title.en || publishedLocations.find((item) => `/areas/${item.slug}/` === path)?.title.en || pages["/"][0];

  function pageView(path) {
    currentPath = path;
    if (!allowed() || !knownRoutes.includes(path)) return false;
    const url = pageLocation(path);
    if (lastPage === url) return false;
    lastPage = url;
    call("config", measurementId, { send_page_view: false, page_location: url, page_referrer: siteOrigin(), allow_google_signals: false, allow_ad_personalization_signals: false });
    call("event", "page_view", { send_to: measurementId, page_location: url, page_referrer: siteOrigin(), page_title: pageTitle(path) });
    return true;
  }

  function initialize(path = currentPath) {
    currentPath = path;
    if (!eligible() || choice() !== "yes") return false;
    if (!initialized) {
      win[`ga-disable-${measurementId}`] = false;
      win.dataLayer = win.dataLayer || [];
      win.gtag = win.gtag || function gtag() { win.dataLayer.push(arguments); };
      call("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      call("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      call("js", new Date());
      initialized = true;
    }
    return pageView(path);
  }

  function trackEvent(name, input = {}) {
    if (!allowed()) return false;
    const safe = safeEventParameters(name, input);
    if (!safe) return false;
    const eventPath = knownRoutes.includes(win.location.pathname) ? win.location.pathname : currentPath;
    call("event", name, { ...safe, send_to: measurementId, page_location: pageLocation(eventPath), page_referrer: siteOrigin() });
    return true;
  }

  function setChoice(value) {
    if (value !== "yes" && value !== "no") return false;
    const wasInitialized = initialized;
    try { win.localStorage.setItem(CONSENT_KEY, value); } catch { return false; }
    if (value === "no") {
      if (idValid) win[`ga-disable-${measurementId}`] = true;
      if (initialized) call("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      initialized = false;
      lastPage = "";
      if (eligible()) removeGaCookies(win);
      if (wasInitialized) (reload || (() => win.location.reload()))();
    }
    return true;
  }

  return { eligible, choice, initialize, pageView, trackEvent, setChoice, isInitialized: () => initialized };
}

let browserRuntime;
export function analyticsRuntime() {
  if (typeof window === "undefined") return null;
  browserRuntime ||= createAnalyticsRuntime({ win: window });
  return browserRuntime;
}
export function trackEvent(name, params) { return analyticsRuntime()?.trackEvent(name, params) || false; }
