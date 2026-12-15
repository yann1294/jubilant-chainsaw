"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useContext, createContext, useRef } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  BadgeCheck,
  ReceiptText,
  Timer,
  Menu,
  X,
  Tag,
  Wrench,
  Settings,
  Droplets,
  Sparkles,
  WashingMachine,
  Search,
  Plus,
  Languages,
  CircuitBoard,
  Waves,
  Wind,
  Gauge,
  CircleDot as Bubble,
  RotateCw,
  Sun,
  Star,
  ExternalLink,
} from "lucide-react";
import data from "./data.json";
import { business, serviceAreas } from "./facts.mjs";
import { googleBusinessUrl, googleReviewUrl } from "./google-config.mjs";
import { AnalyticsConsent } from "./analytics-consent";
import { trackEvent } from "./analytics.mjs";
import { publishedServices, publishedLocations } from "./landing-data.mjs";
import { bookingUrl } from "./landing-booking.mjs";
export { Book } from "./booking";
const areas = serviceAreas;
const brands = "LG Samsung IFB Bosch Siemens Whirlpool Haier".split(" ");
const rates = [
  String(business.inspectionFee),
  "350–550",
  "800–1,500+",
  "700–850",
  "900–1,100",
  "350–450",
];
const mail = business.email,
  wa = business.whatsapp + "?text=",
  tel = `tel:+91${business.phone}`;
function Chat() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M3.6 17.5A10 10 0 1 1 7 20.6L2 22Z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M7 6.8Q5 9 8 13T15 17Q18 17 18 14.5L15 13 13.5 14.5Q10 13 9 10.5L10 9 9 6.5Z"
      />
    </svg>
  );
}
const Context = createContext(null);
export const useSite = () => useContext(Context);
function GoogleLinks({ t, placement }) {
  if (!googleBusinessUrl && !googleReviewUrl) return null;
  return <div className="google-links" data-analytics-placement={placement}>
    {googleBusinessUrl && <a href={googleBusinessUrl} target="_blank" rel="noopener noreferrer external" data-analytics-event="click_google_business_profile"><MapPin size={18} aria-hidden="true" />{t("View us on Google", "Google-இல் எங்களைப் பாருங்கள்")}<ExternalLink size={16} aria-hidden="true" /></a>}
    {googleReviewUrl && <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer external" data-analytics-event="click_google_reviews"><Star size={18} aria-hidden="true" />{t("Leave a Google review", "Google-இல் மதிப்புரை எழுதுங்கள்")}<ExternalLink size={16} aria-hidden="true" /></a>}
  </div>;
}
export function Shell({ children }) {
  const path = usePathname();
  const [ta, T] = useState(false),
    [menu, M] = useState(false),
    [prefsOpen, setPrefsOpen] = useState(false);
  useEffect(() => {
    try {
      T(localStorage.getItem("sv-lang") === "ta");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = ta ? "ta" : "en";
  }, [ta]);
  useEffect(() => M(false), [path]);
  const t = (a, b) => (ta ? b : a),
    k = (x) => data[+ta][x] || data[0][x],
    name = (i) => k("srv_" + (i + 1) + "_t");
  const place = t("South Chennai", "தென் சென்னை"),
    hours = t(`Every day, ${business.hours.open}:00 AM – 7:00 PM`, "தினமும் காலை 9:00 – மாலை 7:00"),
    book = t("Book a visit", "முன்பதிவு");
  const links = ["about", "services", "areas", "contact"].map(
    (id, i) => (
      <Link
        key={id}
        href={"/" + id + "/"}
        aria-current={path.split("/")[1] === id ? "page" : undefined}
        onClick={() => M(false)}
      >
        {t(
          [
            "About us",
            "Services & pricing",
            "Service areas",
            "Contact us",
          ][i],
          [
            "எங்களைப் பற்றி",
            "சேவைகள்",
            "பகுதிகள்",
            "தொடர்புக்கு",
          ][i],
        )}
      </Link>
    ),
  );
  const actions = (
    <>
      <a className="btn red" href={tel}>
        <Phone size={19} />
        {t("Call", "அழைக்க")} {business.phone}
      </a>
      <a
        className="btn outline"
        href={
          wa +
          encodeURIComponent(
            "Hello Sri Vishnu, I need washing machine service.",
          )
        }
      >
        <Chat />
        {t("Book on WhatsApp", "WhatsApp")}
      </a>
    </>
  );
  return (
    <>
      <header>
        <div className="wrap flex items-center justify-between gap-3">
          <a href="/" className="flex items-center gap-2">
            <img width="56" height="56" src="/logo.png" alt="" />
            <strong className="brand">
              Sri Vishnu<small>REPAIR & SERVICE</small>
            </strong>
          </a>
          <nav aria-label="Primary navigation" className="hidden xl:flex gap-7">{links}</nav>
          <div className="flex items-center gap-5">
            <button
              className="flex items-center gap-2"
              type="button"
              aria-label={ta ? "Switch to English" : "தமிழுக்கு மாற்று"}
              onClick={() => {
                trackEvent("language_switch", { language: ta ? "en" : "ta", placement: "header" });
                T(!ta);
                try {
                  localStorage.setItem("sv-lang", ta ? "en" : "ta");
                } catch {}
                document.documentElement.lang = ta ? "en" : "ta";
              }}
            >
              <Languages size={18} />
              {ta ? "English" : "தமிழ்"}
            </button>
            <a className="btn dark desktop" href="/book/">
              {book}
              <ArrowUpRight size={18} />
            </a>
            <button
              className="xl:hidden"
              aria-label={t("Toggle menu", "மெனுவைத் திறக்க அல்லது மூட")}
              aria-controls="mobile-navigation"
              type="button"
              aria-expanded={menu}
              onClick={() => M(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="wrap grid gap-4 py-5 xl:hidden">
            {links}
            <a href="/book/" onClick={() => M(false)}>
              {book}
            </a>
          </nav>
        )}
      </header>
      <Context.Provider value={{ ta, t, k, name, place, hours, book, actions }}>
        <main>{children}</main>
        <AnalyticsConsent open={prefsOpen} onClose={() => setPrefsOpen(false)} onOpen={() => setPrefsOpen(true)} t={t} />
      </Context.Provider>{" "}
      <footer>
        <div className="wrap flex flex-wrap justify-between gap-6">
          <b>Sri Vishnu Repair & Service</b>
          <div>
            {hours}
            <br />
            <a href={tel}>{business.phone}</a> ·{" "}
            <a href={`tel:+91${business.alternatePhone}`}>{business.alternatePhone}</a>
          </div>
          <div>
            <a href={"mailto:" + mail}>{mail}</a>
            <br />
            <a href={business.whatsapp}>WhatsApp · {business.phone}</a>
          </div>
          <div className="footer-policies"><Link href="/contact/">{t("Contact us", "எங்களைத் தொடர்புகொள்ள")}</Link><a href="/privacy/">{t("Privacy", "தனியுரிமை")}</a><a href="/warranty/">{t("Warranty", "உத்தரவாதம்")}</a><a href="/service-terms/">{t("Service terms", "சேவை விதிமுறைகள்")}</a></div>
          <div className="footer-extras"><GoogleLinks t={t} placement="footer" /><button type="button" onClick={() => setPrefsOpen(true)}>{t("Manage analytics preferences", "பகுப்பாய்வு விருப்பங்களை நிர்வகிக்க")}</button></div>
        </div>
      </footer>
      <div className="mobile">{actions}</div>
    </>
  );
}

export function Home() {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);

  return (
    <>
      {" "}
      <div className="wrap hero">
        <div>
          <div className="flex flex-wrap items-center gap-3 meta">
            <span>
              <MapPin size={16} />
              {place}
            </span>
            <i />
            <span>
              <Clock size={16} />
              {hours}
            </span>
          </div>
          <h1>
            {ta ? (
              <>
                வாஷிங் மெஷின் பழுதுபார்ப்பு & ஆழ்ந்த சுத்தம் <em>வீட்டிலேயே.</em>
              </>
            ) : (
              <>
                <em>Doorstep</em> washing
                <br className="wide" /> machine repair &
                <br className="wide" /> deep cleaning
                <span className="accent">.</span>
              </>
            )}
            <span className="sr-only"> {place}</span>
          </h1>
          <p className="intro">
            {t(
              "Doorstep service for front-load, top-load and semi-automatic washing machines across South Chennai.",
              "தென் சென்னை முழுவதும் ஃப்ரண்ட் லோட், டாப் லோட் மற்றும் செமி ஆட்டோமேட்டிக் மெஷின்களுக்கு வீட்டிலேயே சேவை.",
            )}
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            {actions}
            <a className="btn dark" href="#book">
              {book}
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="mt-4 text-sm text-neutral-600">
            {t("Alternate number", "மற்றொரு எண்")}{" "}
            <a
              className="font-semibold underline underline-offset-4 ml-1"
              href={`tel:+91${business.alternatePhone}`}
            >
              {business.alternatePhone}
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            className="photo"
            src="/service.jpg"
            width="1254"
            height="1254"
            fetchPriority="high"
            alt="Technician inspecting a front-load washing machine"
          />
          <a href="/book/?service=0" className="offer" onClick={() => trackEvent("select_service", { service_index: 0, placement: "hero" })}>
            <div className="icon">
              <Tag />
            </div>
            <div>
              <b>₹{business.inspectionFee}</b> {t("Doorstep inspection", "பரிசோதனை")}
              <small>
                {t(
                  "Fully waived when you choose repair",
                  "பழுது பார்த்தால் முழுத் தள்ளுபடி",
                )}
              </small>
            </div>
            <ArrowUpRight size={18} />
          </a>
          <Link className="policy-link" href="/service-terms/">{t("Inspection and pricing terms", "ஆய்வு மற்றும் விலை விதிமுறைகள்")}</Link>
        </div>
      </div>
      <div className="band">
        <div className="wrap grid grid-cols-2 lg:grid-cols-4">
          {[ShieldCheck, BadgeCheck, ReceiptText, Timer].map((Icon, i) => (
            <div className="trust" key={i}>
              <Icon />
              <div>
                {t(
                  [
                    `${business.warrantyYears}-year warranty`,
                    "Replacement parts",
                    "Upfront quotes",
                    "Visit by confirmation",
                  ][i],
                  [
                    "ஓராண்டு உத்தரவாதம்",
                    "மாற்றுப் பாகங்கள்",
                    "முன்கூட்டிய விலை",
                    "உறுதிசெய்த வருகை",
                  ][i],
                )}
                <small>
                  {t(
                    [
                      "On replaced parts",
                      "Matched to your model",
                      "Before work begins",
                      "Time confirmed with you",
                    ][i],
                    [
                      "மாற்றிய பாகங்களுக்கு",
                      "மாடலுக்கு ஏற்ப",
                      "பணி தொடங்கும் முன்",
                      "நேரம் உறுதிசெய்யப்படும்",
                    ][i],
                  )}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="wrap split">
        <div>
          <p className="section-eyebrow">{t("About us", "எங்களைப் பற்றி")}</p>
          <h2>
            {t(
              "Local specialists in Sembakkam",
              "செம்பாக்கத்தில் உங்கள் சேவை நிபுணர்கள்",
            )}
          </h2>
        </div>
        <div>
          <Intro />
          <div className="flex flex-wrap gap-3 mt-6">
            <Link className="btn dark" href="/services/">
              {t("Services & pricing", "சேவைகள் & விலை")}
              <ArrowUpRight />
            </Link>
            <Link className="btn outline" href="/about/">
              {t("About Sri Vishnu", "எங்களைப் பற்றி")}
            </Link>
          </div>
        </div>
      </section>
      <Faq asPage={false} />
      <div className="band">
        <Reviews asPage={false} />
      </div>
    </>
  );
}

export function Intro() {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);

  return (
    <>
      <p>
        {t(
          "Sri Vishnu is a Sembakkam-based team specialising in washing machine repair and preventive care across South Chennai. We visit your home to diagnose faults, remove hard-water scale, deep-clean drums and protect wiring from rodents.",
          "செம்பாக்கத்தைச் சேர்ந்த ஸ்ரீ விஷ்ணு குழு தென் சென்னை முழுவதும் வீட்டிற்கே வந்து வாஷிங் மெஷின் பழுதுபார்ப்பு, உப்புப் படிவு நீக்கம், டிரம் சுத்தம் மற்றும் எலித் தடுப்பு சேவைகளை வழங்குகிறது.",
        )}
      </p>
    </>
  );
}

export function About() {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);

  return (
    <>
      <section className="wrap split">
        <div>
          <p className="section-eyebrow">{place}</p>
          <h1>{t("About Sri Vishnu", "ஸ்ரீ விஷ்ணு பற்றி")}</h1>
          <Intro />
          <a className="btn red mt-6 w-fit" href="/book/">
            {book}
            <ArrowUpRight />
          </a>
        </div>
        <div className="card">
          <h2>{t("What to expect", "சேவை நடைமுறை")}</h2>
          {t(
            [
              "Tell us your machine model and the problem. We’ll confirm a visit time.",
              `We inspect the machine at home for ₹${business.inspectionFee} and quote labour and parts separately.`,
              `Approve the repair and we waive the inspection fee. Replaced parts carry a ${business.warrantyYears}-year warranty.`,
            ],
            [
              "மாடலையும் பிரச்சினையையும் தெரிவிக்கவும். நேரத்தை உறுதி செய்வோம்.",
              "₹199க்கு வீட்டிலேயே ஆய்வு செய்து கூலி மற்றும் பாகங்களின் விலையைத் தெரிவிப்போம்.",
              "பழுது பார்த்தால் ஆய்வுக் கட்டணம் தள்ளுபடி. மாற்றிய பாகங்களுக்கு ஓராண்டு உத்தரவாதம்.",
            ],
          ).map((v, i) => (
            <p className="step" key={i}>
              <b className="accent">0{i + 1}</b>
              {v}
            </p>
          ))}
          <Link href="/areas/" className="underline mt-4">
            {t("Check service areas", "சேவைப் பகுதிகள்")}
          </Link>
        </div>
      </section>{" "}
      <div className="band">
        <div className="wrap grid grid-cols-2 lg:grid-cols-4">
          {[ShieldCheck, BadgeCheck, ReceiptText, Timer].map((Icon, i) => (
            <div className="trust" key={i}>
              <Icon />
              <div>
                {t(
                  [
                    `${business.warrantyYears}-year warranty`,
                    "Replacement parts",
                    "Upfront quotes",
                    "Visit by confirmation",
                  ][i],
                  [
                    "ஓராண்டு உத்தரவாதம்",
                    "மாற்றுப் பாகங்கள்",
                    "முன்கூட்டிய விலை",
                    "உறுதிசெய்த வருகை",
                  ][i],
                )}
                <small>
                  {t(
                    [
                      "On replaced parts",
                      "Matched to your model",
                      "Before work begins",
                      "Time confirmed with you",
                    ][i],
                    [
                      "மாற்றிய பாகங்களுக்கு",
                      "மாடலுக்கு ஏற்ப",
                      "பணி தொடங்கும் முன்",
                      "நேரம் உறுதிசெய்யப்படும்",
                    ][i],
                  )}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="wrap landing-index-intro"><h2>{t("Explore repairs and local service", "பழுதுபார்ப்பு மற்றும் பகுதி சேவைகளைப் பாருங்கள்")}</h2><p>{t("Find the right service, then choose your neighbourhood before requesting a visit.", "சரியான சேவையைப் பார்த்து, வருகை கோருவதற்கு முன் உங்கள் பகுதியைத் தேர்ந்தெடுக்கவும்.")}</p><div className="landing-actions"><Link className="btn dark" href="/services/">{t("View service details", "சேவை விவரங்களைப் பார்க்கவும்")}</Link><Link className="btn outline" href="/areas/">{t("Explore a neighbourhood", "பகுதியைப் பாருங்கள்")}</Link></div></section>
    </>
  );
}

export function Brands() {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);

  return (
    <>
      <div className="band">
        <section className="wrap">
          <p className="section-eyebrow">{t("Machine compatibility", "மெஷின் வகைகள்")}</p>
          <h2>{k("brands_title")}</h2>
          <p>
            {t(
              "Choose your brand to request a visit. Sri Vishnu is an independent repair service.",
              "முன்பதிவுக்கு பிராண்டைத் தேர்ந்தெடுக்கவும். ஸ்ரீ விஷ்ணு ஒரு சுயாதீன பழுதுபார்ப்பு நிறுவனம்.",
            )}
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-7">
            {[...brands, "Other"].map((b, i) => {
              const Icon = [
                RotateCw,
                Bubble,
                WashingMachine,
                Wind,
                Sun,
                Waves,
                Gauge,
                Plus,
              ][i];
              return (
                <a key={b} href={"/book/?brand=" + b} className="maker" onClick={() => trackEvent("select_brand", { brand: b, placement: "brand_card" })}>
                  <span>
                    <Icon />
                    <ArrowUpRight size={16} />
                  </span>
                  <strong>
                    {i === 7 ? t("Other brand", "பிற பிராண்டு") : b}
                  </strong>
                  <small>
                    {
                      [
                        "Direct Drive · Inverter",
                        "EcoBubble",
                        t("Front & top load", "ஃப்ரண்ட் & டாப் லோட்"),
                        ...Array(2).fill(
                          t(
                            "Front load · Washer-dryer",
                            "ஃப்ரண்ட் லோட் · டிரையர்",
                          ),
                        ),
                        ...Array(2).fill(t("All models", "அனைத்து மாடல்கள்")),
                        t("Ask about your model", "மாடல் பற்றி கேளுங்கள்"),
                      ][i]
                    }
                  </small>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}

export function Services() {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);

  return (
    <>
      {" "}
      <section id="services" className="wrap">
        <p className="section-eyebrow">{t("Services & pricing", "சேவைகள் & விலை")}</p>
        <h1>{t("What does your machine need?", "எந்த சேவை தேவை?")}</h1>
        <p>
          {t(
            "We fix spin, noise and drainage issues at home. Labour and replacement parts are quoted separately before work begins. Published ranges are estimates.",
            "சுழற்சி, சத்தம், வடிகால் பிரச்சினைகளை வீட்டிலேயே சரிசெய்வோம். பணி தொடங்கும்முன் கூலி மற்றும் மாற்றுப் பாகங்களுக்குத் தனித்தனி விலை கூறப்படும். இங்குள்ள விலைகள் மதிப்பீடுகள்.",
          )}
        </p>
        <h2>{t("Service options and published estimates", "சேவை வகைகளும் வெளியிடப்பட்ட மதிப்பீடுகளும்")}</h2>
        <div className="cards">
          {[Search, Wrench, Settings, Droplets, Sparkles, WashingMachine].map(
            (Icon, i) => (
              <a key={i} href={"/book/?service=" + i} className="card" onClick={() => trackEvent("select_service", { service_index: i, placement: "service_card" })}>
                <Icon className="accent" />
                <h3>{name(i)}</h3>
                <p>
                  {k("srv_" + (i + 1) + "_d")}{" "}
                  {i === 5 &&
                    t(
                      "Moving home? We also uninstall, fit transit locks and reinstall.",
                      "வீடு மாற்றும்போது அகற்றி மீண்டும் நிறுவுவோம்.",
                    )}
                </p>
                <strong className="flex justify-between mt-auto pt-5">
                  ₹{rates[i]} {i > 0 && i < 3 ? t("labour", "கூலி") : ""}
                  <ArrowUpRight className="accent" />
                </strong>
              </a>
            ),
          )}
        </div>
        <section className="landing-index-intro"><h2>{t("Detailed service guides", "விரிவான சேவை வழிகாட்டிகள்")}</h2><div className="landing-index-grid">{publishedServices.map((item) => <article key={item.slug} className="landing-index-card"><h3>{item.heading[ta ? "ta" : "en"]}</h3><p>{item.overview[ta ? "ta" : "en"]}</p><div className="landing-actions"><Link href={`/services/${item.slug}/`}>{t("View service details", "சேவை விவரங்களைப் பார்க்கவும்")}</Link><Link href={bookingUrl({ service: item.bookingService, machine: item.machine })} onClick={() => trackEvent("click_service_booking", { service_slug: item.slug, placement: "service_card" })}>{t("Book this service", "இந்தச் சேவையை முன்பதிவு செய்க")}</Link></div></article>)}</div></section>
      </section>
      <Brands />
    </>
  );
}

export function Areas() {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);

  return (
    <>
      {" "}
      <div className="band">
        <section className="wrap" id="areas">
          <h1>{k("areas_title")}</h1>
          <p>
            {t(
              "Select your neighbourhood to request a visit.",
              "முன்பதிவுக்கு உங்கள் பகுதியைத் தேர்ந்தெடுக்கவும்.",
            )}
          </p>
          <div className="flex flex-wrap gap-2 mt-6">
            {areas.map((a) => (
              <a
                className="chip"
                key={a}
                href={"/book/?area=" + encodeURIComponent(a)}
                onClick={() => trackEvent("select_area", { area: a, placement: "area_chip" })}
              >
                {a}
              </a>
            ))}
          </div>
          <div className="landing-index-intro"><h2>{t("Explore a neighbourhood", "பகுதியைப் பற்றி அறியுங்கள்")}</h2><div className="landing-index-grid">{publishedLocations.map((item) => <article key={item.slug} className="landing-index-card"><h3>{item.heading[ta ? "ta" : "en"]}</h3><p>{item.overview[ta ? "ta" : "en"]}</p><Link href={`/areas/${item.slug}/`}>{t("Explore this area", "இந்தப் பகுதியைப் பாருங்கள்")}</Link></article>)}</div><p>{t("All listed neighbourhoods above remain available in the booking form, including areas without a dedicated guide.", "மேலே உள்ள அனைத்து பகுதிகளும், தனிப் பக்கம் இல்லாவிட்டாலும், முன்பதிவுப் படிவத்தில் உள்ளன.")}</p></div>
        </section>
      </div>
    </>
  );
}

export function Reviews({ asPage = true }) {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState("next");
  const touchStart = useRef(null);
  const count = data[2].length;
  const show = (index, movement) => {
    setDirection(movement);
    setActive((index + count) % count);
  };

  return (
    <>
      {" "}
      <section className="wrap" id="reviews">
        {asPage ? <h1>{k("rev_title")}</h1> : <h2>{k("rev_title")}</h2>}
        {asPage ? (
          <div className="cards">
            {data[2].map((a, i) => (
              <blockquote lang="en" className="card" key={a}>
                <p>{k("rev_" + (i + 1) + "_text")}</p>
                <b className="mt-auto pt-5">{a}</b>
              </blockquote>
            ))}
          </div>
        ) : (
          <div
            className="review-slider"
            role="region"
            aria-label={t("Customer testimonials", "வாடிக்கையாளர் கருத்துகள்")}
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") { event.preventDefault(); show(active - 1, "previous"); }
              if (event.key === "ArrowRight") { event.preventDefault(); show(active + 1, "next"); }
            }}
            onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
            onTouchEnd={(event) => {
              if (!touchStart.current) return;
              const dx = event.changedTouches[0].clientX - touchStart.current.x;
              const dy = event.changedTouches[0].clientY - touchStart.current.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(active + (dx < 0 ? 1 : -1), dx < 0 ? "next" : "previous");
              touchStart.current = null;
            }}
          >
            <div className="review-slide" aria-live="polite" aria-atomic="true">
              <blockquote lang="en" className={`card review-card review-enter-${direction}`} key={active}>
                <span className="review-mark" aria-hidden="true">“</span>
                <p>{k("rev_" + (active + 1) + "_text")}</p>
                <b>{data[2][active]}</b>
              </blockquote>
            </div>
            <div className="review-controls">
              <button type="button" className="review-arrow" onClick={() => show(active - 1, "previous")} aria-label={t("Previous testimonial", "முந்தைய கருத்து")}><ChevronLeft aria-hidden="true" /></button>
              <div className="review-dots" aria-label={t("Choose a testimonial", "கருத்தைத் தேர்ந்தெடுக்கவும்")}>
                {data[2].map((person, index) => <button type="button" key={person} className="review-dot" aria-label={t(`Show testimonial ${index + 1}`, `கருத்து ${index + 1}-ஐக் காட்டு`)} aria-pressed={index === active} onClick={() => show(index, index < active ? "previous" : "next")} />)}
              </div>
              <span className="review-count" aria-hidden="true">{active + 1} / {count}</span>
              <button type="button" className="review-arrow" onClick={() => show(active + 1, "next")} aria-label={t("Next testimonial", "அடுத்த கருத்து")}><ChevronRight aria-hidden="true" /></button>
            </div>
          </div>
        )}
      </section>
      {asPage && <div className="wrap pb-12">
        <GoogleLinks t={t} placement="reviews" />
        <Link className="btn red w-fit" href="/book/">
          {book}
          <ArrowUpRight />
        </Link>
      </div>}
    </>
  );
}

export function Faq({ asPage = true }) {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);
  const questions = t(
    [
      "How much is the inspection fee?",
      "What does the warranty cover?",
      "How soon can a technician arrive?",
      "Can you fix OE, UE, dE or E1 errors?",
    ],
    [
      "பரிசோதனைக் கட்டணம் எவ்வளவு?",
      "உத்தரவாதம் எதற்குப் பொருந்தும்?",
      "எப்போது வருவீர்கள்?",
      "OE, UE, dE, E1 பிழைகளைச் சரிசெய்ய முடியுமா?",
    ],
  );
  const answers = t(
    [
      `₹${business.inspectionFee}. We waive the entire fee when you go ahead with the repair.`,
      `Replaced spare parts carry a ${business.warrantyYears}-year warranty.`,
      "A requested visit time needs our confirmation. Call us if your request is urgent.",
      "Yes. We check drainage, drum balance, door locks and water supply. The meaning of a code depends on your model.",
    ],
    [
      `₹${business.inspectionFee}. பழுது பார்த்தால் கட்டணம் முழுமையாகத் தள்ளுபடி செய்யப்படும்.`,
      "மாற்றப்படும் அனைத்து உதிரி பாகங்களுக்கும் ஓராண்டு உத்தரவாதம்.",
      "நீங்கள் விரும்பும் வருகை நேரத்தை நாங்கள் உறுதிசெய்ய வேண்டும். அவசரம் என்றால் அழைக்கவும்.",
      "ஆம். மாடலுக்கு ஏற்ப வடிகால், கதவு, நீர் வரத்து மற்றும் சமநிலையைச் சோதிப்போம்.",
    ],
  );

  return (
    <>
      {" "}
      <section className="wrap split" id="faq">
        {asPage ? <h1>{t("Frequently asked questions", "அடிக்கடி கேட்கும் கேள்விகள்")}</h1> : <h2>{t("Frequently asked questions", "அடிக்கடி கேட்கும் கேள்விகள்")}</h2>}
        <div>
          {questions.map((q, i) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{answers[i]}</p>
            </details>
          ))}
        </div>
      </section>
      {asPage && <div className="wrap pb-12">
        <Link className="btn red w-fit" href="/book/">
          {book}
          <ArrowUpRight />
        </Link>
      </div>}
    </>
  );
}

export function ContactPage() {
  const { t, hours, book } = useContext(Context);
  return (
    <section className="wrap contact-page">
      <p className="eyebrow">{business.name} · {business.base}, {business.region}</p>
      <h1>{t("Contact us", "எங்களைத் தொடர்புகொள்ள")}</h1>
      <p className="intro">{t("Need service, want to change a visit request, or have a question about a repair? Choose the way that works for you.", "சேவை தேவையா, வருகைக் கோரிக்கையை மாற்ற வேண்டுமா அல்லது பழுதுபார்ப்பு பற்றிக் கேள்வி உள்ளதா? உங்களுக்கு ஏற்ற வழியில் தொடர்புகொள்ளுங்கள்.")}</p>
      <div className="cards contact-cards">
        <div className="card">
          <Phone className="accent" aria-hidden="true" />
          <h2>{t("Call us", "அழைக்கவும்")}</h2>
          <p>{t("Primary number", "முதன்மை எண்")}</p>
          <a href={`tel:+91${business.phone}`}>{business.phone}</a>
          <p className="mt-4">{t("Alternate number (calls only)", "மாற்று எண் (அழைப்புக்கு மட்டும்)")}</p>
          <a href={`tel:+91${business.alternatePhone}`}>{business.alternatePhone}</a>
        </div>
        <div className="card">
          <Chat />
          <h2>WhatsApp</h2>
          <p>{t("Open a chat with our primary number. You will need to write and send your message in WhatsApp.", "எங்கள் முதன்மை எண்ணில் உரையாடலைத் திறக்கவும். WhatsApp-இல் உங்கள் செய்தியை எழுதி நீங்களே அனுப்ப வேண்டும்.")}</p>
          <a href={business.whatsapp}>WhatsApp · {business.phone}</a>
        </div>
        <div className="card">
          <ReceiptText className="accent" aria-hidden="true" />
          <h2>{t("Email us", "மின்னஞ்சல் அனுப்பவும்")}</h2>
          <p>{t("Your email app will open; press Send there to send your message.", "உங்கள் மின்னஞ்சல் செயலி திறக்கும்; செய்தியை அனுப்ப அங்கு அனுப்பு என்பதை அழுத்தவும்.")}</p>
          <a href={`mailto:${business.email}`}>{business.email}</a>
        </div>
      </div>
      <div className="contact-details">
        <h2>{t("Service area and hours", "சேவைப் பகுதி மற்றும் நேரம்")}</h2>
        <p>{t("Based in Sembakkam, serving South Chennai.", "செம்பாக்கத்தை மையமாகக் கொண்டு தென் சென்னையில் சேவை வழங்குகிறோம்.")} <Link href="/areas/">{t("See service areas", "சேவைப் பகுதிகளைப் பார்க்கவும்")}</Link></p>
        <p>{hours} ({business.timezone})</p>
        <p>{t("A requested visit time needs confirmation from us.", "நீங்கள் கோரும் வருகை நேரத்தை நாங்கள் உறுதிசெய்ய வேண்டும்.")}</p>
        <GoogleLinks t={t} placement="contact" />
        <Link className="btn red w-fit mt-5" href="/book/">{book}<ArrowUpRight size={18} /></Link>
      </div>
    </section>
  );
}
