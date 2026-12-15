"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, CheckCircle2, MapPin, Wrench } from "lucide-react";
import { useSite } from "./views";
import { business } from "./facts.mjs";
import { publishedServices, publishedLocations, serviceBySlug, locationBySlug } from "./landing-data.mjs";
import { bookingUrl } from "./landing-booking.mjs";
import { areaPath, servicePath } from "./landing-seo.mjs";
import { trackEvent } from "./analytics.mjs";

function Breadcrumbs({ kind, item, t, lang }) {
  return <nav className="landing-crumbs" aria-label={t("Breadcrumb", "வழித்தடம்")}><ol>
    <li><Link href="/">{t("Home", "முகப்பு")}</Link></li>
    <li><Link href={kind === "service" ? "/services/" : "/areas/"}>{kind === "service" ? t("Services", "சேவைகள்") : t("Service areas", "சேவைப் பகுதிகள்")}</Link></li>
    <li aria-current="page">{item.title[lang]}</li>
  </ol></nav>;
}
function BookingCta({ href, label, onClick }) {
  return <Link href={href} className="btn red" onClick={onClick}>{label}<ArrowUpRight size={18} aria-hidden="true" /></Link>;
}
function RelatedServices({ current, area, t, lang }) {
  const items = current ? current.related.map(serviceBySlug).filter(Boolean) : area.availableServices.map(serviceBySlug).filter(Boolean);
  return <section className="landing-section"><h2>{t("Related services", "தொடர்புடைய சேவைகள்")}</h2><div className="landing-related">{items.map((item) => <Link key={item.slug} href={servicePath(item)} onClick={() => trackEvent("click_related_service", { service_slug: item.slug, placement: "related_service" })}><Wrench size={18} aria-hidden="true" />{item.heading[lang]}<ArrowUpRight size={17} aria-hidden="true" /></Link>)}</div></section>;
}

export function ServiceDetail({ item }) {
  const { ta, t } = useSite();
  const lang = ta ? "ta" : "en";
  const viewed = useRef(null);
  useEffect(() => {
    const report = () => { if (viewed.current !== item.slug && trackEvent("view_service", { service_slug: item.slug, placement: "service_page" })) viewed.current = item.slug; };
    report(); window.addEventListener("sv-analytics-ready", report);
    return () => window.removeEventListener("sv-analytics-ready", report);
  }, [item.slug]);
  const book = bookingUrl({ service: item.bookingService, machine: item.machine });
  return <article className="wrap landing-page">
    <Breadcrumbs kind="service" item={item} t={t} lang={lang} />
    <div className="landing-hero"><p className="section-eyebrow">{item.serviceLabel[lang]}</p><h1>{item.heading[lang]}</h1><p className="landing-lead">{item.overview[lang]}</p><div className="landing-actions"><BookingCta href={book} label={t("Book this service", "இந்தச் சேவையை முன்பதிவு செய்க")} onClick={() => trackEvent("click_service_booking", { service_slug: item.slug, placement: "service_page" })} /><Link className="btn outline" href="/services/">{t("All services", "அனைத்து சேவைகள்")}</Link></div></div>
    <div className="landing-grid"><section className="landing-section"><h2>{t("Common reasons to call", "சேவை கோருவதற்கான பொதுவான காரணங்கள்")}</h2><div className="landing-tiles">{item.symptoms.map((entry) => <div key={entry.en}><CheckCircle2 aria-hidden="true" /><p>{entry[lang]}</p></div>)}</div><p>{t("These signs do not confirm a diagnosis.", "இந்த அறிகுறிகள் மட்டுமே பழுதுக்கான உறுதியான காரணம் அல்ல.")}</p></section><section className="landing-section"><h2>{t("What we inspect", "நாங்கள் ஆய்வு செய்வது")}</h2><ul className="landing-list">{item.inspect.map((entry) => <li key={entry.en}>{entry[lang]}</li>)}</ul><p>{t("Supported machines:", "சேவை செய்யப்படும் மெஷின்கள்:")} {item.supportedMachines[lang]}</p></section></div>
    <section className="landing-section"><h2>{t("How the visit works", "வருகை எப்படி நடைபெறும்")}</h2><ol className="landing-steps">{item.process.map((entry, index) => <li key={entry.en}><b>{String(index + 1).padStart(2, "0")}</b><span>{entry[lang]}</span></li>)}</ol></section>
    <div className="landing-grid"><section className="landing-section landing-note"><h2>{t("Pricing", "விலை")}</h2><p>{item.pricing[lang]}</p><p>{item.inspection[lang]}</p><Link href="/service-terms/">{t("Read pricing terms", "விலை விதிமுறைகளைப் படிக்கவும்")}</Link></section><section className="landing-section landing-note"><h2>{t("Replacement parts warranty", "மாற்று உதிரி பாக உத்தரவாதம்")}</h2><p>{item.warranty[lang]}</p><Link href="/warranty/">{t("Read warranty details", "உத்தரவாத விவரங்களைப் படிக்கவும்")}</Link></section></div>
    <section className="landing-section"><h2>{t("Questions about this service", "இந்தச் சேவை பற்றிய கேள்விகள்")}</h2>{item.faqs.map((faq) => <details className="landing-faq" key={faq.q.en}><summary>{faq.q[lang]}</summary><p>{faq.a[lang]}</p></details>)}</section>
    <RelatedServices current={item} t={t} lang={lang} />
    <section className="landing-section"><h2>{t("Where we visit", "சேவை வழங்கும் பகுதிகள்")}</h2><div className="landing-related">{publishedLocations.map((area) => <Link key={area.slug} href={areaPath(area)}><MapPin size={18} aria-hidden="true" />{area.title[lang]}<ArrowUpRight size={17} aria-hidden="true" /></Link>)}</div><Link href="/areas/">{t("See every supported booking area", "முன்பதிவுக்கான அனைத்து பகுதிகளையும் பார்க்கவும்")}</Link></section>
    <div className="landing-bottom"><p>{t("Ready to request a visit? We will confirm the time after contacting you.", "வருகை கோரத் தயாரா? தொடர்புகொண்ட பின் நேரத்தை உறுதிசெய்வோம்.")}</p><BookingCta href={book} label={t("Book this service", "இந்தச் சேவையை முன்பதிவு செய்க")} onClick={() => trackEvent("click_service_booking", { service_slug: item.slug, placement: "service_page" })} /></div>
  </article>;
}

export function AreaDetail({ item }) {
  const { ta, t } = useSite();
  const lang = ta ? "ta" : "en";
  const viewed = useRef(null);
  useEffect(() => {
    const report = () => { if (viewed.current !== item.slug && trackEvent("view_service_area", { area_slug: item.slug, placement: "area_page" })) viewed.current = item.slug; };
    report(); window.addEventListener("sv-analytics-ready", report);
    return () => window.removeEventListener("sv-analytics-ready", report);
  }, [item.slug]);
  const choices = item.bookingArea ? [item.bookingArea] : item.coverage;
  return <article className="wrap landing-page">
    <Breadcrumbs kind="area" item={item} t={t} lang={lang} />
    <div className="landing-hero"><p className="section-eyebrow">{t("Service area", "சேவை பகுதி")}</p><h1>{item.heading[lang]}</h1><p className="landing-lead">{item.overview[lang]}</p></div>
    <div className="landing-grid"><section className="landing-section"><h2>{t("Request a visit", "வருகை கோருங்கள்")}</h2><p>{item.guidance[lang]}</p><div className="landing-actions">{choices.map((area) => <BookingCta key={area} href={bookingUrl({ area })} label={item.slug === "tambaram" ? t(`Book ${area}`, `${area === "Tambaram East" ? "தாம்பரம் கிழக்கு" : "தாம்பரம் மேற்கு"} முன்பதிவு`) : t("Book in Sembakkam", "செம்பாக்கத்தில் முன்பதிவு")} onClick={() => trackEvent("click_area_booking", { area_slug: item.slug, placement: "area_page" })} />)}</div></section><section className="landing-section landing-note"><h2>{t("Before you book", "முன்பதிவுக்கு முன்")}</h2><p>{t(`Sri Vishnu is based in ${business.base}. A requested time is a preference until we confirm it. The ₹${business.inspectionFee} inspection fee is waived if you proceed with repair.`, `ஸ்ரீ விஷ்ணு செம்பாக்கத்தை மையமாகக் கொண்டது. வருகை நேரத்தை நாங்கள் உறுதிசெய்ய வேண்டும். பழுதுபார்த்தால் ₹${business.inspectionFee} ஆய்வுக் கட்டணம் தள்ளுபடி செய்யப்படும்.`)}</p><Link href="/service-terms/">{t("Service terms", "சேவை விதிமுறைகள்")}</Link></section></div>
    <RelatedServices area={item} t={t} lang={lang} />
    <section className="landing-section"><h2>{t("Other published areas", "பிற வெளியிடப்பட்ட பகுதிகள்")}</h2><div className="landing-related">{item.related.map(locationBySlug).filter(Boolean).map((area) => <Link key={area.slug} href={areaPath(area)}><MapPin size={18} aria-hidden="true" />{area.title[lang]}<ArrowUpRight size={17} aria-hidden="true" /></Link>)}</div><Link href="/areas/">{t("View all booking areas", "அனைத்து முன்பதிவு பகுதிகளையும் பார்க்கவும்")}</Link></section>
  </article>;
}
