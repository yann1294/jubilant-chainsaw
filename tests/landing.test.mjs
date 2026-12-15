import test from "node:test";
import assert from "node:assert/strict";
import { publishedServices, publishedLocations, serviceBySlug, locationBySlug, locationPages, landingRoutes } from "../app/landing-data.mjs";
import { bookingUrl, bookingPreselection } from "../app/landing-booking.mjs";
import { landingMetadata } from "../app/landing-seo.mjs";
import { safeEventParameters, createAnalyticsRuntime } from "../app/analytics.mjs";

test("landing models have unique slugs, complete bilingual content and only published routes", () => {
  assert.equal(new Set(landingRoutes).size, 10);
  for (const item of publishedServices) {
    assert.equal(serviceBySlug(item.slug), item);
    for (const key of ["title", "description", "heading", "overview", "supportedMachines", "pricing", "warranty"]) assert.ok(item[key].en && item[key].ta, `${item.slug}: ${key}`);
    assert.ok(item.symptoms.length && item.inspect.length && item.process.length && item.faqs.length && item.related.length);
    assert.match(bookingUrl({ service: item.bookingService, machine: item.machine }), /^\/book\/\?service=[0-5]/);
  }
  for (const item of publishedLocations) assert.ok(item.heading.en && item.heading.ta && item.guidance.en && item.guidance.ta);
  for (const draft of locationPages.filter((item) => item.status === "draft")) {
    assert.equal(locationBySlug(draft.slug), undefined);
    assert.ok(!landingRoutes.includes(`/areas/${draft.slug}/`));
  }
  assert.equal(serviceBySlug("unknown"), undefined);
  assert.equal(locationBySlug("unknown"), undefined);
});

test("booking links preserve valid choices and leave Tambaram unselected until a side is chosen", () => {
  assert.equal(bookingUrl({ service: 4 }), "/book/?service=4");
  assert.equal(bookingUrl({ service: 3 }), "/book/?service=3");
  assert.equal(bookingUrl({ service: 2 }), "/book/?service=2");
  assert.equal(bookingUrl({ service: 5 }), "/book/?service=5");
  assert.equal(bookingUrl({ service: 0, machine: "Front-load", area: "Sembakkam", brand: "LG" }), "/book/?service=0&machine=Front-load&area=Sembakkam&brand=LG");
  assert.equal(bookingUrl({ area: "Tambaram East" }), "/book/?area=Tambaram+East");
  assert.equal(bookingUrl({ area: "Tambaram West" }), "/book/?area=Tambaram+West");
  assert.equal(bookingUrl({ area: "Tambaram" }), "/book/");
  assert.deepEqual(bookingPreselection(new URLSearchParams("service=0&machine=Top-load&area=Tambaram+West&brand=Bosch")), { Service: "0", Machine: "Top-load", Area: "Tambaram West", Brand: "Bosch" });
  assert.deepEqual(bookingPreselection(new URLSearchParams("service=99&machine=Unknown&area=Tambaram&brand=Invalid&name=Private")), { Service: "", Machine: "", Area: "", Brand: "" });
  assert.ok(!bookingUrl({ service: 3, name: "Private" }).includes("Private"));
});

test("metadata and consented landing events use only safe route identifiers", () => {
  const titles = new Set();
  for (const item of publishedServices) titles.add(landingMetadata(item, "service").title.absolute);
  for (const item of publishedLocations) titles.add(landingMetadata(item, "area").title.absolute);
  assert.equal(titles.size, 10);
  assert.deepEqual(safeEventParameters("view_service", { service_slug: "deep-cleaning", name: "Private" }), { placement: "site", service_slug: "deep-cleaning" });
  assert.equal(safeEventParameters("view_service", { service_slug: "unknown" }), null);
  assert.equal(safeEventParameters("view_service_area", { area_slug: "selaiyur" }), null);
  const store = new Map();
  const win = { location: { hostname: "www.srivishnuwasherpro.in", protocol: "https:" }, localStorage: { getItem: (key) => store.get(key), setItem: (key, value) => store.set(key, value) }, document: { cookie: "" } };
  const calls = [];
  const runtime = createAnalyticsRuntime({ win, enabled: true, measurementId: "G-TEST1234", send: (...args) => calls.push(args) });
  assert.equal(runtime.initialize("/services/deep-cleaning/"), false);
  runtime.setChoice("yes");
  assert.equal(runtime.initialize("/services/deep-cleaning/"), true);
  assert.equal(runtime.pageView("/services/deep-cleaning/"), false);
  assert.equal(runtime.trackEvent("view_service", { service_slug: "deep-cleaning", name: "Private" }), true);
  assert.doesNotMatch(JSON.stringify(calls), /Private|\?/);
});
