import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { publicRoutes, siteOrigin, siteUrl, assetUrl } from "../app/site-config.mjs";
import { pageMetadata } from "../app/seo.mjs";
import sitemap from "../app/sitemap.js";
import robots from "../app/robots.js";
import { landingRoutes, publishedServices, publishedLocations, locationPages } from "../app/landing-data.mjs";
import { landingMetadata, landingGraph } from "../app/landing-seo.mjs";
import { business, serviceAreas } from "../app/facts.mjs";

const out = new URL("../out/", import.meta.url);
const file = (path) => readFileSync(new URL(path, out), "utf8");
const unescapeHtml = (s) => s.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'");
const tag = (html, expression) => unescapeHtml(html.match(expression)?.[1] || "");

test("production origin rejects preview and local configuration", () => {
  for (const value of [undefined, "http://localhost:3000", "https://site.vercel.app", "https://srivishnuwasherpro.in", "bad"]) assert.equal(siteOrigin(value), "https://www.srivishnuwasherpro.in");
  assert.equal(siteOrigin("https://www.srivishnuwasherpro.in/"), "https://www.srivishnuwasherpro.in");
  assert.equal(siteUrl("/book/?service=0&brand=LG"), "https://www.srivishnuwasherpro.in/book/");
  assert.equal(assetUrl("/sitemap.xml"), "https://www.srivishnuwasherpro.in/sitemap.xml");
});

test("all public routes export unique metadata, valid JSON-LD and internal links", () => {
  assert.equal(publicRoutes.length, 11);
  const titles = new Set(), descriptions = new Set();
  for (const route of publicRoutes) {
    const path = route === "/" ? "index.html" : `${route.slice(1)}index.html`;
    assert.ok(existsSync(new URL(path, out)), path);
    const html = file(path);
    const title = tag(html, /<title>([^<]+)<\/title>/);
    const description = tag(html, /<meta name="description" content="([^"]+)"/);
    const canonical = tag(html, /<link rel="canonical" href="([^"]+)"/);
    assert.equal(canonical, siteUrl(route), route);
    assert.equal(title, pageMetadata(route).title.absolute, route);
    assert.equal(description, pageMetadata(route).description, route);
    assert.ok(title && description);
    titles.add(title); descriptions.add(description);
    assert.equal(tag(html, /<meta property="og:url" content="([^"]+)"/), canonical);
    assert.equal(tag(html, /<meta name="twitter:card" content="([^"]+)"/), "summary_large_image");
    assert.match(html, /lang="en"/);
    assert.match(html, /தமிழ்/);
    assert.doesNotMatch(html, /<script[^>]+src="https:\/\/www\.googletagmanager\.com\/gtag\/js/, `${route}: GA must wait for consent`);
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
    assert.ok(scripts.length >= 2, route);
    const graphs = scripts.map((match) => JSON.parse(match[1]));
    assert.ok(graphs.some((graph) => graph["@graph"]?.some((node) => node["@type"] === "WebPage" && node.url === canonical)));
    for (const match of html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
      const href = match[1];
      if (href.startsWith("/_next/")) continue;
      const target = href === "/" ? "index.html" : href.endsWith("/") ? `${href.slice(1)}index.html` : href.slice(1);
      assert.ok(existsSync(new URL(target, out)), `${route}: ${href}`);
    }
    assert.doesNotMatch(html, /https?:\/\/(?:localhost|[^"\s<]*vercel\.app)/i);
  }
  assert.equal(titles.size, 11);
  assert.equal(descriptions.size, 11);
});

test("sitemap and robots contain only canonical production routes", () => {
  const expected = [...publicRoutes, ...landingRoutes].map(siteUrl);
  const urls = sitemap().map(({ url }) => url);
  assert.deepEqual(urls, expected);
  assert.deepEqual([...file("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]), expected);
  assert.doesNotMatch(file("sitemap.xml"), /<lastmod>|<loc>[^<]*\?|localhost|vercel\.app/);
  assert.deepEqual(robots(), { rules: { userAgent: "*", allow: "/" }, sitemap: assetUrl("/sitemap.xml") });
  assert.match(file("robots.txt"), /User-Agent: \*\nAllow: \/\n/);
  assert.match(file("robots.txt"), /Sitemap: https:\/\/www\.srivishnuwasherpro\.in\/sitemap\.xml/);
});

test("published landing routes export unique content, metadata, schema and links; drafts stay out", () => {
  assert.equal(publishedServices.length, 8);
  assert.equal(publishedLocations.length, 2);
  assert.equal(new Set(landingRoutes).size, landingRoutes.length);
  const titles = new Set(publicRoutes.map((route) => pageMetadata(route).title.absolute));
  const descriptions = new Set(publicRoutes.map((route) => pageMetadata(route).description));
  for (const [kind, items] of [["service", publishedServices], ["area", publishedLocations]]) for (const item of items) {
    const path = `/${kind === "service" ? "services" : "areas"}/${item.slug}/`;
    const html = file(`${path.slice(1)}index.html`);
    const metadata = landingMetadata(item, kind);
    const graph = landingGraph(item, kind);
    assert.equal(tag(html, /<title>([^<]+)<\/title>/), metadata.title.absolute);
    assert.equal(tag(html, /<meta name="description" content="([^"]+)"/), metadata.description);
    assert.equal(tag(html, /<link rel="canonical" href="([^"]+)"/), siteUrl(path));
    assert.equal(tag(html, /<meta property="og:url" content="([^"]+)"/), siteUrl(path));
    assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
    assert.match(html, /தமிழ்/);
    assert.match(html, /<nav[^>]+aria-label="Breadcrumb"/);
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map((match) => JSON.parse(match[1]));
    assert.ok(scripts.some((script) => script["@graph"]?.some((node) => node["@type"] === "Service" && node.provider["@id"] === `${siteUrl()}#business`)));
    assert.ok(graph["@graph"].some((node) => node["@type"] === "Service" && node.provider["@id"] === `${siteUrl()}#business`));
    assert.ok(graph["@graph"].some((node) => node["@type"] === "BreadcrumbList" && node.itemListElement.length === 3));
    titles.add(metadata.title.absolute); descriptions.add(metadata.description);
    for (const match of html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
      if (match[1].startsWith("/_next/")) continue;
      const target = match[1] === "/" ? "index.html" : match[1].endsWith("/") ? `${match[1].slice(1)}index.html` : match[1].slice(1);
      assert.ok(existsSync(new URL(target, out)), `${path}: ${match[1]}`);
    }
  }
  assert.equal(titles.size, publicRoutes.length + landingRoutes.length);
  assert.equal(descriptions.size, publicRoutes.length + landingRoutes.length);
  for (const draft of locationPages.filter((item) => item.status === "draft")) {
    assert.ok(!existsSync(new URL(`areas/${draft.slug}/index.html`, out)));
    assert.ok(!file("sitemap.xml").includes(`/areas/${draft.slug}/`));
  }
});

test("custom 404 and sharing assets are exported", () => {
  const html = file("404.html");
  assert.match(html, /<meta name="robots" content="noindex"/);
  assert.match(html, /We could not find that page/);
  assert.match(file("../app/not-found.jsx"), /பக்கத்தைக்/);
  for (const name of ["og-image.jpg", "favicon.ico", "icon-192.png", "icon-512.png", "apple-touch-icon.png"]) assert.ok(existsSync(new URL(name, out)), name);
});

test("navigation and informational pages keep the requested content and contact actions", () => {
  for (const route of [...publicRoutes, ...landingRoutes]) {
    const html = file(route === "/" ? "index.html" : `${route.slice(1)}index.html`);
    const header = html.match(/<header>([\s\S]*?)<\/header>/)?.[1] || "";
    assert.ok(header.includes("/logo.png"), route);
    assert.doesNotMatch(header, /href="\/book\//, `${route}: header booking link`);
  }
  const main = (path) => file(path).match(/<main>([\s\S]*?)<\/main>/)?.[1] || "";
  const home = main("index.html");
  assert.match(home, /href="#book"/);
  assert.match(home, /href="\/areas\/sembakkam\/"/);
  assert.match(home, /href="\/areas\/tambaram\/"/);
  const about = main("about/index.html");
  assert.deepEqual([...about.matchAll(/<h[12][^>]*>([^<]+)<\/h[12]>/g)].map((match) => match[1]), ["About Sri Vishnu", "What to expect"]);
  assert.doesNotMatch(about, /href="\/book\/|class="trust|landing-index-intro/);
  const areas = main("areas/index.html");
  assert.match(areas, /South Chennai Service Coverage/);
  assert.equal([...areas.matchAll(/class="chip"/g)].length, serviceAreas.length);
  assert.doesNotMatch(areas, /Explore a neighbourhood|landing-index-grid/);
  const contact = main("contact/index.html");
  for (const heading of ["Call us", "WhatsApp", "Email us"]) assert.match(contact, new RegExp(`<h2>${heading}</h2>`));
  for (const value of [business.phone, business.alternatePhone, business.email]) assert.ok(contact.includes(value));
  assert.doesNotMatch(contact, /A requested visit time needs confirmation from us|href="\/book\/|contact-details/);
});
