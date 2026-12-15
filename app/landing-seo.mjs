import { business } from "./facts.mjs";
import { assetUrl, siteUrl } from "./site-config.mjs";

export const servicePath = (item) => `/services/${item.slug}/`;
export const areaPath = (item) => `/areas/${item.slug}/`;

export function landingMetadata(item, kind) {
  const path = kind === "service" ? servicePath(item) : areaPath(item);
  const title = `${item.title.en} | ${business.name}`;
  const description = item.description.en;
  const url = siteUrl(path);
  const image = assetUrl("/og-image.jpg");
  return {
    title: { absolute: title }, description,
    robots: { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", siteName: business.name, title, description, url, images: [{ url: image, width: 1200, height: 630, alt: `${business.name} washing machine service` }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function landingGraph(item, kind) {
  const path = kind === "service" ? servicePath(item) : areaPath(item);
  const parent = kind === "service" ? "/services/" : "/areas/";
  const parentName = kind === "service" ? "Services" : "Service areas";
  const url = siteUrl(path);
  const businessId = `${siteUrl()}#business`;
  const service = { "@type": "Service", "@id": `${url}#service`, name: item.heading.en, description: kind === "service" ? item.overview.en : `Washing machine inspection, repair, cleaning and installation in ${item.coverage.join(" and ")}.`, provider: { "@id": businessId }, areaServed: kind === "service" ? { "@type": "Place", name: business.region } : item.coverage.map((name) => ({ "@type": "Place", name })), serviceType: "Washing machine service" };
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: item.title.en, description: kind === "service" ? item.description.en : item.overview.en, isPartOf: { "@id": `${siteUrl()}#website` }, about: { "@id": businessId }, mainEntity: { "@id": service["@id"] }, inLanguage: ["en", "ta"] },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
      { "@type": "ListItem", position: 2, name: parentName, item: siteUrl(parent) },
      { "@type": "ListItem", position: 3, name: item.title.en, item: url },
    ] },
    service,
  ] };
}
