# Service page content guide

Service records live in `app/landing-data.mjs`. Each published record has a stable `id` and `slug`, bilingual `title`, `description`, `heading`, `overview`, symptom and inspection lists, process, supported machines, pricing, warranty, FAQs, related service slugs, and an existing booking service number. Route generation, metadata and sitemap entries read the published records; no route needs to be added by hand.

To add a service, confirm the work and wording with the owner, then add English and Tamil text for every field. Choose an existing booking option from `app/facts.mjs` (0 inspection, 1 minor breakdown, 2 major drum/gearbox/PCB, 3 descaling, 4 deep clean, 5 installation). Use `machine` only when a type is known, and `symptomIds` only for symptoms the customer actually selected or clearly described. Do not preselect a fault solely from a page title. `app/landing-booking.mjs` validates all query values. Add relevant internal links from the services index and another service page.

Use confirmed rate-card language. The ₹199 inspection fee is waived when repair proceeds. Labour and replacement parts are quoted separately. Do not turn an estimate into a guaranteed price, or apply the installation price range to shifting without an owner-confirmed quote. The one-year warranty applies to replacement spare parts, not every service. Check English and Tamil on a narrow phone screen, then run `npm run build`, `npm test`, and `npm run test:export`. Inspect the generated canonical, title, description, H1, JSON-LD and booking link.

Existing machine-specific pages preselect only machine type and the inspection option. This asks for diagnosis rather than claiming a particular broken part. Keep personal details out of internal URLs.
