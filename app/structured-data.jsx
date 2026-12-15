import { business, serviceAreas, services } from "./facts.mjs";
import { pages } from "./seo.mjs";
import { assetUrl, siteUrl } from "./site-config.mjs";
import { googleBusinessUrl } from "./google-config.mjs";

const businessId = `${siteUrl()}#business`;
const websiteId = `${siteUrl()}#website`;

export const faqItems = [
  { question: "How much is the inspection fee?", answer: `₹${business.inspectionFee}. We waive the entire fee when you go ahead with the repair.` },
  { question: "What does the warranty cover?", answer: `Replaced spare parts carry a ${business.warrantyYears}-year warranty.` },
  { question: "How soon can a technician arrive?", answer: "A requested visit time needs our confirmation. Call us if your request is urgent." },
  { question: "Can you fix OE, UE, dE or E1 errors?", answer: "Yes. We check drainage, drum balance, door locks and water supply. The meaning of a code depends on your model." },
];

export function globalGraph() {
  return {
    "@context": "https://schema.org", "@graph": [
      {
        "@type": ["LocalBusiness", "Organization"], "@id": businessId,
        name: business.name, url: siteUrl(), image: assetUrl("/logo.png"), logo: assetUrl("/logo.png"),
        ...(googleBusinessUrl ? { sameAs: [googleBusinessUrl] } : {}),
        telephone: [`+91${business.phone}`, `+91${business.alternatePhone}`], email: business.email,
        address: { "@type": "PostalAddress", streetAddress: business.street, addressLocality: business.city, postalCode: business.postalCode, addressRegion: "Tamil Nadu", addressCountry: "IN" },
        areaServed: [business.region, ...serviceAreas].map((name) => ({ "@type": "Place", name })),
        openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "19:00" },
        currenciesAccepted: "INR",
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Washing machine services", itemListElement: services.map((name, index) => ({ "@type": "OfferCatalog", name, itemListElement: index === 0 ? [{ "@type": "Offer", price: business.inspectionFee, priceCurrency: "INR", description: "Inspection fee waived when repair proceeds." }] : undefined })) },
      },
      { "@type": "WebSite", "@id": websiteId, name: business.name, url: siteUrl(), publisher: { "@id": businessId }, inLanguage: ["en", "ta"] },
    ],
  };
}

export function pageGraph(path) {
  const nodes = [{ "@type": "WebPage", "@id": `${siteUrl(path)}#webpage`, url: siteUrl(path), name: pages[path][0], description: pages[path][1], isPartOf: { "@id": websiteId }, about: { "@id": businessId }, inLanguage: ["en", "ta"] }];
  if (path !== "/") nodes.push({ "@type": "BreadcrumbList", "@id": `${siteUrl(path)}#breadcrumbs`, itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
    { "@type": "ListItem", position: 2, name: pages[path][0], item: siteUrl(path) },
  ] });
  if (path === "/services/") nodes.push(...services.map((name, index) => ({ "@type": "Service", "@id": `${siteUrl(path)}#service-${index + 1}`, name, provider: { "@id": businessId }, areaServed: { "@type": "Place", name: business.region }, serviceType: "Washing machine service" })));
  if (path === "/" || path === "/faq/") nodes.push({ "@type": "FAQPage", "@id": `${siteUrl(path)}#faq`, mainEntity: faqItems.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) });
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function JsonLd({ data }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
