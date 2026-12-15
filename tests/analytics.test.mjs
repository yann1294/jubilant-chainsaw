import test from "node:test";
import assert from "node:assert/strict";
import { createAnalyticsRuntime, createBookingAttemptTracker, safeEventParameters, trackBookingOutcome, CONSENT_KEY } from "../app/analytics.mjs";
import { validatedGoogleUrl } from "../app/google-config.mjs";
import { deliverRequest } from "../app/booking-logic.mjs";

function mockBrowser(hostname = "www.srivishnuwasherpro.in") {
  const store = new Map();
  const cookies = [];
  const win = {
    location: { hostname, protocol: "https:", reload: () => { win.reloads++; } },
    localStorage: { getItem: (key) => store.get(key), setItem: (key, value) => store.set(key, value) },
    document: { get cookie() { return "_ga=old; _ga_TEST=old"; }, set cookie(value) { cookies.push(value); } },
    reloads: 0,
  };
  return { win, store, cookies };
}
const id = "G-TEST1234"; // synthetic test ID; no network tag is loaded

test("analytics stays inert without configuration, consent or production hostname", () => {
  for (const [hostname, enabled, measurementId] of [
    ["www.srivishnuwasherpro.in", false, id],
    ["www.srivishnuwasherpro.in", true, ""],
    ["localhost", true, id],
    ["preview.vercel.app", true, id],
  ]) {
    const { win } = mockBrowser(hostname);
    const calls = [];
    const runtime = createAnalyticsRuntime({ win, enabled, measurementId, send: (...args) => calls.push(args) });
    runtime.setChoice("yes");
    assert.equal(runtime.eligible(), false);
    assert.equal(runtime.initialize("/book/"), false);
    assert.equal(runtime.trackEvent("click_call", { placement: "hero" }), false);
    assert.deepEqual(calls, []);
    assert.equal(win.dataLayer, undefined);
  }
  const { win } = mockBrowser();
  const calls = [];
  const runtime = createAnalyticsRuntime({ win, enabled: true, measurementId: id, send: (...args) => calls.push(args) });
  assert.equal(runtime.initialize("/"), false);
  assert.equal(runtime.pageView("/book/"), false);
  assert.deepEqual(calls, []);
});

test("accepted consent sends one sanitized page view per route transition", () => {
  const { win, store } = mockBrowser();
  const calls = [];
  const runtime = createAnalyticsRuntime({ win, enabled: true, measurementId: id, send: (...args) => calls.push(args) });
  assert.equal(runtime.setChoice("yes"), true);
  assert.equal(store.get(CONSENT_KEY), "yes");
  assert.deepEqual(calls, []);
  assert.equal(runtime.initialize("/"), true);
  assert.equal(runtime.initialize("/"), false);
  assert.equal(runtime.pageView("/book/"), true);
  assert.equal(runtime.pageView("/book/"), false);
  assert.equal(runtime.pageView("/book/?service=0&phone=8123456789"), false);
  assert.equal(runtime.pageView("/about/"), true);
  const pageViews = calls.filter(([command, name]) => command === "event" && name === "page_view");
  assert.equal(pageViews.length, 3);
  assert.deepEqual(pageViews.map(([, , params]) => params.page_location), [
    "https://www.srivishnuwasherpro.in/", "https://www.srivishnuwasherpro.in/book/", "https://www.srivishnuwasherpro.in/about/",
  ]);
  assert.ok(calls.some(([command, , params]) => command === "config" && params.send_page_view === false));
  assert.ok(calls.some(([command, mode, params]) => command === "consent" && mode === "default" && params.analytics_storage === "denied"));
  assert.ok(calls.some(([command, mode, params]) => command === "consent" && mode === "update" && params.analytics_storage === "granted" && params.ad_storage === "denied"));
  assert.doesNotMatch(JSON.stringify(calls), /8123456789|phone=|localhost|vercel\.app/);
});

test("events use a strict allowlist and cannot carry form or outbound URL data", () => {
  const { win } = mockBrowser();
  const calls = [];
  const runtime = createAnalyticsRuntime({ win, enabled: true, measurementId: id, send: (...args) => calls.push(args) });
  runtime.setChoice("yes"); runtime.initialize("/book/");
  const privateData = { Name: "Private Name", Phone: "8123456789", email: "private@example.com", Issue: "Street address", Model: "Serial123", href: "https://wa.me/?text=private", raw_error: "private" };
  assert.equal(runtime.trackEvent("click_whatsapp", { placement: "booking_form", ...privateData }), true);
  assert.equal(runtime.trackEvent("select_area", { area: "Sembakkam", ...privateData }), true);
  assert.equal(runtime.trackEvent("select_area", { area: "123 Secret Street" }), false);
  assert.equal(runtime.trackEvent("select_brand", { brand: "LG" }), true);
  assert.equal(runtime.trackEvent("select_service", { service_index: 0 }), true);
  assert.equal(runtime.trackEvent("booking_error", { error_type: "rejected" }), true);
  assert.equal(runtime.trackEvent("booking_error", { error_type: "Raw provider error" }), false);
  assert.equal(runtime.trackEvent("language_switch", { language: "ta" }), true);
  assert.equal(runtime.trackEvent("unknown_event", privateData), false);
  assert.equal(safeEventParameters("click_call", { placement: "bogus", ...privateData }).placement, "site");
  assert.doesNotMatch(JSON.stringify(calls), /Private Name|8123456789|private@example|Secret Street|Serial123|text=private|raw_error|phone=/);
});

test("rejection and withdrawal send nothing further and clear first-party GA cookies", () => {
  const { win, store, cookies } = mockBrowser();
  const calls = [];
  const runtime = createAnalyticsRuntime({ win, enabled: true, measurementId: id, send: (...args) => calls.push(args) });
  runtime.setChoice("no");
  assert.equal(runtime.initialize("/"), false);
  assert.deepEqual(calls, []);
  runtime.setChoice("yes"); runtime.initialize("/");
  const before = calls.length;
  runtime.setChoice("no");
  assert.equal(win[`ga-disable-${id}`], true);
  assert.equal(store.get(CONSENT_KEY), "no");
  assert.equal(win.reloads, 1);
  assert.ok(cookies.some((value) => value.startsWith("_ga=; Max-Age=0")));
  assert.equal(runtime.trackEvent("click_call"), false);
  assert.equal(runtime.pageView("/book/"), false);
  assert.equal(calls.length, before + 1); // consent update only
});

test("booking attempts and mocked provider outcomes count only accepted requests", async () => {
  const events = [];
  const emit = (name, params) => events.push([name, params]);
  const attempt = createBookingAttemptTracker(emit);
  assert.equal(attempt.start(), true);
  assert.equal(attempt.start(), false);
  const accepted = await deliverRequest({}, async () => ({ ok: true, json: async () => ({ success: "true" }) }));
  trackBookingOutcome(accepted, "booking_form", emit);
  attempt.finish();
  assert.equal(attempt.start(), true);
  const rejected = await deliverRequest({}, async () => ({ ok: false }));
  trackBookingOutcome(rejected, "booking_form", emit);
  const uncertain = await deliverRequest({}, async () => ({ ok: true, json: async () => ({ unexpected: true }) }));
  trackBookingOutcome(uncertain, "booking_form", emit);
  assert.deepEqual(events.map(([name]) => name), ["booking_start", "booking_request_accepted", "booking_start", "booking_error", "booking_error"]);
  assert.deepEqual(events.filter(([name]) => name === "booking_error").map(([, params]) => params.error_type), ["rejected", "uncertain"]);
});

test("only supported Google-owned public link shapes are accepted", () => {
  assert.equal(validatedGoogleUrl("https://www.google.com/maps/place/example", "profile"), "https://www.google.com/maps/place/example");
  assert.equal(validatedGoogleUrl("https://g.page/r/example/review", "review"), "https://g.page/r/example/review");
  for (const url of ["http://g.page/r/example", "https://google.com.evil.example/maps/place/x", "https://www.google.com.evil.example/maps", "https://evil.example", "https://www.google.com/search?q=example", "javascript:alert(1)"]) assert.equal(validatedGoogleUrl(url, "profile"), "");
});
