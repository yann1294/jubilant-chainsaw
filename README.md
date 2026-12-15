# Sri Vishnu Repair & Service website

A bilingual English and Tamil website for Sri Vishnu Repair & Service, a washing machine repair service based in Sembakkam and serving South Chennai. Customers can read about services and policies, then request a visit through FormSubmit, WhatsApp, or their email app. A requested date or visit window is a preference until the business confirms it.

The site uses **Next.js App Router**, **React**, **Tailwind CSS**, and a **static export**. There is no application server, database, payment flow, or live appointment calendar.

## Requirements and local setup

- Node.js 22
- npm (the project has a `package-lock.json`)

```bash
npm ci
npm run dev
```

Open the local address printed by Next.js. The development command uses Webpack. Copy `.env.example` to `.env.local` if you want to set `NEXT_PUBLIC_SITE_URL` explicitly. The canonical production origin is `https://www.srivishnuwasherpro.in`; the build uses it as a safe fallback and ignores local, preview, non-www or malformed origins. The non-www domain redirects to www on Vercel. Page URLs use trailing slashes, while assets, `/robots.txt` and `/sitemap.xml` do not.

Optional Google settings are `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_GOOGLE_BUSINESS_URL`, `NEXT_PUBLIC_GOOGLE_REVIEW_URL`, and `NEXT_PUBLIC_ANALYTICS_ENABLED=false`. Leave values empty until the owner supplies real IDs and public links. Analytics requires both a valid measurement ID and `NEXT_PUBLIC_ANALYTICS_ENABLED=true`, and runs only on the HTTPS www production hostname after the visitor accepts. Google links and the Search Console meta tag remain hidden when unconfigured. See [GA4 setup](docs/google-analytics-setup.md), [Search Console setup](docs/google-search-console.md), [Business Profile links](docs/google-business-profile.md), and [event definitions](docs/analytics-events.md).

## Build and test

```bash
npm test
npm run build
npm run test:export
```

`npm test` runs focused booking and analytics tests with mocked provider responses and Google calls. It does **not** send a booking or an analytics request. Run `npm run test:export` after `npm run build` to validate exported routes, metadata, JSON-LD, links, sitemap, robots and assets.

`npm run build` creates the static site in `out/`. The build output is generated and ignored by Git; rebuild it from the source before publishing. The Next.js configuration uses `output: "export"` and `trailingSlash: true`, so a static host should serve `out/` at the domain root and resolve routes such as `/book/` to their `index.html` files. No Next.js server is needed in production.

The service index links to eight dedicated bilingual service guides. The area index links to published Sembakkam and Tambaram guides while keeping every supported neighbourhood directly bookable. Four proposed area guides remain unpublished drafts until distinct, verified local details are available. See the [service content guide](docs/service-content-guide.md), [location content guide](docs/location-content-guide.md) and [local SEO roadmap](docs/local-seo-roadmap.md).

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home, inspection offer, FAQs, testimonial slider, and visit request form |
| `/about/` | Business and service process |
| `/services/` | Services and estimated price ranges |
| `/areas/` | Neighbourhoods served |
| `/contact/` | Phone, WhatsApp, email, service area, and hours |
| `/reviews/` | Direct link to reviews, which also appear on the home page |
| `/faq/` | Direct link to FAQs, which also appear on the home page |
| `/book/` | Visit request form |
| `/privacy/` | Privacy notice |
| `/warranty/` | Replacement-parts warranty |
| `/service-terms/` | Service, pricing, and cancellation terms |

The header switches between English and Tamil. The choice is stored as `sv-lang` in the browser's local storage. If a visitor makes an analytics choice, only `sv-analytics=yes` or `no` is also stored. Form entries remain in the open page while the customer changes languages; they are not saved in local storage. Analytics preferences can be changed from the footer.

## Booking flow

The booking form on the home page and `/book/` asks for a name, mobile number, neighbourhood, brand, and service. Symptoms, machine details, issue notes, date, and visit window are optional. It asks for a neighbourhood at this stage; the business can request the exact address during follow-up. Available windows are calculated in `Asia/Kolkata`, and windows that have already started today are hidden. The customer can also choose **No preference**.

Service cards, area links, and brand links can preselect the form using `service`, `area`, and `brand` query parameters. The site does not put customer-entered details in internal page URLs.

The same validated request details are prepared for each delivery method:

1. **Send request** posts to FormSubmit's AJAX endpoint for the business email address. A successful provider response means FormSubmit accepted the request; it does not prove inbox receipt or confirm a visit. Failed or uncertain attempts are not retried automatically.
2. **WhatsApp** shows a disclosure before opening a prepared message to the primary number. The customer must press **Send** in WhatsApp.
3. **Email app** opens a prepared draft. The customer must press **Send** in their email app.

The phone link is available as another fallback. The alternate number is for phone calls only. The site has no configured analytics code or booking database. The hosting provider and third-party messaging services may have their own processing and logs; see the privacy notice and internal policy map for what remains to be confirmed.

**Live delivery is not yet verified.** Before publishing, the owner should activate FormSubmit and follow [the delivery checklist](docs/booking-delivery-checklist.md), including inbox and spam checks and confirmation that WhatsApp and email messages arrive. Use synthetic details for development and tests; do not send a live booking during automated testing.

## Project layout

| Path | Contents |
| --- | --- |
| `app/*/page.jsx` | App Router page entry points |
| `app/views.jsx` and `app/data.json` | Shared layout, existing page content, and translations |
| `app/booking.jsx` | Interactive booking form |
| `app/booking-logic.mjs` | India-time rules, validation, message preparation, and FormSubmit delivery |
| `app/facts.mjs` | Shared business contact, fee, warranty, hours, and visit-window facts |
| `app/site-config.mjs`, `app/seo.mjs`, `app/structured-data.jsx` | Production URLs, route metadata and schema graph |
| `app/google-config.mjs`, `app/analytics.mjs`, `app/analytics-consent.jsx` | Optional Google configuration, consent and allowlisted events |
| `app/policies.jsx` | English and Tamil policy page content |
| `app/style.css` | Tailwind import and site styles |
| `public/` | Logo and service image |
| `tests/` | Booking logic tests |
| `docs/policy-map.md` | Internal source audit and owner decisions; not a public page |
| `ROADMAP.md` | Implemented work and future stages |
| `docs/seo-checklist.md` | Search Console, validation and production checks |
| `docs/google-*.md`, `docs/analytics-events.md` | Google account setup and event checklist |

When changing business details, update `app/facts.mjs` first and review the policy text, FAQs, service descriptions, and translations for matching wording. The policy map lists decisions that still need owner and professional review, including warranty claim details, cancellation and refund terms, and privacy handling. Do not publish unconfirmed terms.

## Publishing boundaries

This repository produces files for static hosting; building it does not deploy them. Verify all eleven routes on the chosen host, including direct page loads and English/Tamil behavior on desktop and mobile. Complete the live delivery checklist and owner decisions before launch. The project deliberately does not include a server-side booking API, staff dashboard, or payments.
