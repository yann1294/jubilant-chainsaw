import { business } from "./facts.mjs";
import { assetUrl, siteUrl } from "./site-config.mjs";

export const brand = business.name;
export const ogImage = assetUrl("/og-image.jpg");
export const pages = Object.freeze({
  "/": ["Washing Machine Repair & Deep Cleaning in South Chennai", "Doorstep washing machine repair, deep cleaning and descaling across South Chennai. ₹199 inspection fee waived when you proceed with repair."],
  "/about/": ["About Our Sembakkam Repair Service", "Learn how Sri Vishnu Repair & Service diagnoses washing machine faults, quotes for repairs and arranges confirmed visits in South Chennai."],
  "/services/": ["Washing Machine Services & Pricing", "Explore washing machine inspection, repairs, descaling, deep cleaning and installation in South Chennai, with published starting price ranges."],
  "/areas/": ["South Chennai Service Areas", "See the South Chennai neighbourhoods served from Sembakkam and select your area to request a washing machine service visit."],
  "/reviews/": ["Customer Experiences", "Read customer testimonials about washing machine repair and cleaning by Sri Vishnu Repair & Service in South Chennai."],
  "/faq/": ["Washing Machine Service FAQs", "Answers about the ₹199 inspection, replacement parts warranty, visit confirmation and washing machine error codes."],
  "/book/": ["Request a Doorstep Visit", "Request a washing machine repair or cleaning visit in South Chennai. Choose a service and preferred time; the visit is confirmed after we contact you."],
  "/contact/": ["Contact Our Sembakkam Team", "Call, WhatsApp or email Sri Vishnu Repair & Service for washing machine service across South Chennai. Open every day from 9 AM to 7 PM."],
  "/privacy/": ["Privacy Notice", "Read how service request details and language preferences are handled on the Sri Vishnu Repair & Service website."],
  "/warranty/": ["Replacement Parts Warranty", "Read the one-year warranty information for replacement spare parts fitted by Sri Vishnu Repair & Service."],
  "/service-terms/": ["Service & Pricing Terms", "Read Sri Vishnu Repair & Service terms for inspection fees, repair quotes, visit requests and cancellations."],
});

export function pageMetadata(path) {
  const [shortTitle, description] = pages[path];
  const title = path === "/" ? `${shortTitle} | ${brand}` : `${shortTitle} | ${brand}`;
  const url = siteUrl(path);
  return {
    title: { absolute: title }, description,
    robots: { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", siteName: brand, title, description, url, images: [{ url: ogImage, width: 1200, height: 630, alt: `${brand} washing machine repair in South Chennai` }] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}
