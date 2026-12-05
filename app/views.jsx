"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useContext, createContext } from "react";
import {
  ArrowUpRight,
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
} from "lucide-react";
import data from "./data.json";
const areas =
  "Tambaram East,Tambaram West,Sembakkam,Selaiyur,Chromepet,Medavakkam,Velachery,Pallikaranai,Camp Road,Chitlapakkam,Madipakkam,Adambakkam,Nanganallur,Kovilambakkam,Nanmangalam,Perumbakkam,Urapakkam,Guduvanchery,OMR,ECR".split(
    ",",
  );
const brands = "LG Samsung IFB Bosch Siemens Whirlpool Haier".split(" ");
const rates = [
  "199",
  "350–550",
  "800–1,500+",
  "700–850",
  "900–1,100",
  "350–450",
];
const mail = "manivishnubosch@gmail.com",
  wa = "https://wa.me/918124302848?text=",
  tel = "tel:+918124302848";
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
export function Shell({ children }) {
  const path = usePathname();
  const [ta, T] = useState(false),
    [menu, M] = useState(false);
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
    hours = t("Every day, 9:00 AM – 7:00 PM", "தினமும் காலை 9:00 – மாலை 7:00"),
    book = t("Book a visit", "முன்பதிவு");
  const links = ["about", "services", "areas", "reviews", "faq"].map(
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
            "Reviews",
            "FAQs",
          ][i],
          [
            "எங்களைப் பற்றி",
            "சேவைகள்",
            "பகுதிகள்",
            "மதிப்புரைகள்",
            "கேள்விகள்",
          ][i],
        )}
      </Link>
    ),
  );
  const actions = (
    <>
      <a className="btn red" href={tel}>
        <Phone size={19} />
        {t("Call", "அழைக்க")} 81243 02848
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
          <nav className="hidden xl:flex gap-7">{links}</nav>
          <div className="flex items-center gap-5">
            <button
              className="flex items-center gap-2"
              onClick={() => {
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
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => M(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="wrap grid gap-4 py-5 xl:hidden">
            {links}
            <a href="/book/" onClick={() => M(false)}>
              {book}
            </a>
          </nav>
        )}
      </header>
      <Context.Provider value={{ ta, t, k, name, place, hours, book, actions }}>
        <main>{children}</main>
      </Context.Provider>{" "}
      <footer>
        <div className="wrap flex flex-wrap justify-between gap-6">
          <b>Sri Vishnu Repair & Service</b>
          <div>
            {hours}
            <br />
            <a href={tel}>8124302848</a> ·{" "}
            <a href="tel:+917094102848">7094102848</a>
          </div>
          <div>
            <a href={"mailto:" + mail}>{mail}</a>
            <br />
            <a href="https://wa.me/918124302848">WhatsApp · 8124302848</a>
          </div>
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
                வாஷிங் மெஷின் பழுதுபார்ப்பு & ஆழ்ந்த சுத்தம் <em>அன்றே.</em>
              </>
            ) : (
              <>
                <em>Same-day</em> washing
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
          <div className="flex flex-wrap gap-3 mt-7">{actions}</div>
          <div className="mt-4 text-sm text-neutral-600">
            {t("Alternate number", "மற்றொரு எண்")}{" "}
            <a
              className="font-semibold underline underline-offset-4 ml-1"
              href="tel:+917094102848"
            >
              70941 02848
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            className="photo"
            src="/service.jpg"
            fetchPriority="high"
            alt="Technician inspecting a front-load washing machine"
          />
          <a href="/book/?service=0" className="offer">
            <div className="icon">
              <Tag />
            </div>
            <div>
              <b>₹199</b> {t("Doorstep inspection", "பரிசோதனை")}
              <small>
                {t(
                  "Fully waived when you choose repair",
                  "பழுது பார்த்தால் முழுத் தள்ளுபடி",
                )}
              </small>
            </div>
            <ArrowUpRight size={18} />
          </a>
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
                    "1-year warranty",
                    "100% genuine spares",
                    "Upfront quotes",
                    "Same-day visits",
                  ][i],
                  [
                    "ஓராண்டு உத்தரவாதம்",
                    "அசல் பாகங்கள்",
                    "முன்கூட்டிய விலை",
                    "அன்றே சேவை",
                  ][i],
                )}
                <small>
                  {t(
                    [
                      "On replaced parts",
                      "Matched to your model",
                      "Before work begins",
                      "At your doorstep",
                    ][i],
                    [
                      "மாற்றிய பாகங்களுக்கு",
                      "மாடலுக்கு ஏற்ப",
                      "பணி தொடங்கும் முன்",
                      "உங்கள் வீட்டில்",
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
          <label>{t("About us", "எங்களைப் பற்றி")}</label>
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
      <Brands />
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
          <label>{place}</label>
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
              "We inspect the machine at home for ₹199 and quote labour and parts separately.",
              "Approve the repair and we waive the inspection fee. Replaced parts carry a one-year warranty.",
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
                    "1-year warranty",
                    "100% genuine spares",
                    "Upfront quotes",
                    "Same-day visits",
                  ][i],
                  [
                    "ஓராண்டு உத்தரவாதம்",
                    "அசல் பாகங்கள்",
                    "முன்கூட்டிய விலை",
                    "அன்றே சேவை",
                  ][i],
                )}
                <small>
                  {t(
                    [
                      "On replaced parts",
                      "Matched to your model",
                      "Before work begins",
                      "At your doorstep",
                    ][i],
                    [
                      "மாற்றிய பாகங்களுக்கு",
                      "மாடலுக்கு ஏற்ப",
                      "பணி தொடங்கும் முன்",
                      "உங்கள் வீட்டில்",
                    ][i],
                  )}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function Brands() {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);

  return (
    <>
      <div className="band">
        <section className="wrap">
          <label>{t("Machine compatibility", "மெஷின் வகைகள்")}</label>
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
                <a key={b} href={"/book/?brand=" + b} className="maker">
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
        <label>{t("Services & pricing", "சேவைகள் & விலை")}</label>
        <h1>{t("What does your machine need?", "எந்த சேவை தேவை?")}</h1>
        <p>
          {t(
            "We fix spin, noise and drainage issues at home. Spare parts are billed separately at manufacturer rates.",
            "சுழற்சி, சத்தம், வடிகால் பிரச்சினைகளை வீட்டிலேயே சரிசெய்வோம். உதிரி பாகங்களுக்குத் தனிக் கட்டணம்.",
          )}
        </p>
        <div className="cards">
          {[Search, Wrench, Settings, Droplets, Sparkles, WashingMachine].map(
            (Icon, i) => (
              <a key={i} href={"/book/?service=" + i} className="card">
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
              >
                {a}
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export function Reviews() {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);

  return (
    <>
      {" "}
      <section className="wrap" id="reviews">
        <h1>{k("rev_title")}</h1>
        <div className="cards">
          {data[2].map((a, i) => (
            <blockquote lang="en" className="card" key={a}>
              <p>{k("rev_" + (i + 1) + "_text")}</p>
              <b className="mt-auto pt-5">{a}</b>
            </blockquote>
          ))}
        </div>
      </section>
      <div className="wrap pb-12">
        <Link className="btn red w-fit" href="/book/">
          {book}
          <ArrowUpRight />
        </Link>
      </div>
    </>
  );
}

export function Faq() {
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
      "₹199. We waive the entire fee when you go ahead with the repair.",
      "All replaced spare parts carry a one-year warranty.",
      "Typically within 60–120 minutes of booking, depending on location and availability. We confirm the time with you.",
      "Yes. We check drainage, drum balance, door locks and water supply. The meaning of a code depends on your model.",
    ],
    [
      "₹199. பழுது பார்த்தால் கட்டணம் முழுமையாகத் தள்ளுபடி செய்யப்படும்.",
      "மாற்றப்படும் அனைத்து உதிரி பாகங்களுக்கும் ஓராண்டு உத்தரவாதம்.",
      "பொதுவாக 60–120 நிமிடங்களில். நேரத்தை உறுதி செய்வோம்.",
      "ஆம். மாடலுக்கு ஏற்ப வடிகால், கதவு, நீர் வரத்து மற்றும் சமநிலையைச் சோதிப்போம்.",
    ],
  );

  return (
    <>
      {" "}
      <section className="wrap split" id="faq">
        <h1>
          {t("Frequently asked questions", "அடிக்கடி கேட்கும் கேள்விகள்")}
        </h1>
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
      <div className="wrap pb-12">
        <Link className="btn red w-fit" href="/book/">
          {book}
          <ArrowUpRight />
        </Link>
      </div>
    </>
  );
}

export function Book() {
  const { ta, t, k, name, place, hours, book, actions } = useContext(Context);
  const [service, S] = useState(""),
    [area, A] = useState(""),
    [result, R] = useState(""),
    [busy, B] = useState(false);

  const [brand, setBrand] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (areas.includes(q.get("area"))) A(q.get("area"));
    if ([...brands, "Other"].includes(q.get("brand"))) setBrand(q.get("brand"));
    if (rates.some((_, i) => String(i) === q.get("service")))
      S(q.get("service"));
  }, []);
  async function submit(e) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    fields.Service = data[0]["srv_" + (+service + 1) + "_t"];
    const msg = encodeURIComponent(
      "Sri Vishnu service request\n" +
        Object.entries(fields)
          .map(([a, b]) => a + ": " + b)
          .join("\n"),
    );
    const mode = e.nativeEvent.submitter?.value;
    if (mode === "chat" || mode === "mail") {
      location.href =
        mode === "chat"
          ? wa + msg
          : "mailto:" + mail + "?subject=Service%20request&body=" + msg;
      return;
    }
    B(true);
    R("");
    try {
      const res = await fetch("https://formsubmit.co/ajax/" + mail, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok || String((await res.json()).success) !== "true")
        throw Error();
      R("ok");
    } catch {
      R("error");
    } finally {
      B(false);
    }
  }

  return (
    <>
      {" "}
      <div className="band">
        <section className="wrap split" id="book">
          <div>
            <label>{place}</label>
            <h1>{k("book_title")}</h1>
            <p>
              {t(
                "Tell us what went wrong. We’ll contact you to confirm your visit.",
                "பிரச்சினையைத் தெரிவிக்கவும். நேரத்தை உறுதிசெய்ய உங்களைத் தொடர்புகொள்வோம்.",
              )}
            </p>
          </div>
          <form
            onSubmit={submit}
            onChange={() => R("")}
            className="grid sm:grid-cols-2 gap-4"
          >
            {["Name", "Phone", "Area", "Brand", "Service", "Date", "Issue"].map(
              (n, i) => (
                <div className={i === 6 ? "sm:col-span-2" : ""} key={n}>
                  <label htmlFor={n}>
                    {k("lbl_" + n.toLowerCase())}
                    {i < 5 ? " *" : ""}
                  </label>
                  {i === 6 ? (
                    <textarea name={n} id={n} />
                  ) : i >= 2 && i <= 4 ? (
                    <select
                      name={n}
                      id={n}
                      required
                      value={i === 2 ? area : i === 4 ? service : brand}
                      onChange={(e) =>
                        i === 2
                          ? A(e.target.value)
                          : i === 4
                            ? S(e.target.value)
                            : setBrand(e.target.value)
                      }
                    >
                      <option value="">{t("Select", "தேர்வு செய்க")}</option>
                      {(i === 2
                        ? areas
                        : i === 3
                          ? [...brands, "Other"]
                          : rates
                      ).map((v, j) => (
                        <option key={v} value={i === 4 ? j : v}>
                          {i === 4 ? name(j) : v}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      required={i < 2}
                      type={i === 1 ? "tel" : "text"}
                      pattern={
                        i === 1
                          ? "[6-9][0-9]{9}"
                          : i === 0
                            ? ".*\\S.*"
                            : undefined
                      }
                      placeholder={i === 1 ? "8124302848" : undefined}
                      name={n}
                      id={n}
                    />
                  )}
                </div>
              ),
            )}
            <label className="sm:col-span-2">
              {t("Machine type", "மெஷின் வகை")}
              <select name="Machine">
                <option value="">—</option>
                {[
                  "Front-load",
                  "Top-load",
                  "Semi-automatic",
                  "Washer-dryer",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <div className="sm:col-span-2">
              <p className="text-sm">
                {t(
                  "Send your details by email through FormSubmit, or open WhatsApp and send the prepared message.",
                  "FormSubmit மூலம் மின்னஞ்சல் அனுப்பவும் அல்லது WhatsApp செய்தியைத் திறந்து அனுப்பவும்.",
                )}
              </p>
              <div className="flex flex-wrap gap-3 my-4">
                <button disabled={busy} className="btn red">
                  {busy ? "…" : t("Send request", "அனுப்பு")}
                </button>
                <button value="chat" className="btn outline">
                  <Chat />
                  WhatsApp
                </button>
              </div>
              <div role="status">
                {result === "ok"
                  ? t(
                      "Request submitted. Please wait for confirmation.",
                      "கோரிக்கை அனுப்பப்பட்டது. உறுதிப்படுத்தலுக்குக் காத்திருக்கவும்.",
                    )
                  : result && (
                      <>
                        {t(
                          "Delivery unconfirmed. Try WhatsApp or ",
                          "அனுப்பியதை உறுதி செய்ய முடியவில்லை. ",
                        )}
                        <button className="underline" value="mail">
                          {t("open your email app", "மின்னஞ்சலைத் திறக்கவும்")}
                        </button>
                      </>
                    )}
              </div>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
