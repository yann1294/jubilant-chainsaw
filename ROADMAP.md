# Sri Vishnu feature roadmap

The site currently exports eleven static pages. FormSubmit is configured to forward requests by email, while WhatsApp opens a prepared message. Neither method reserves a time slot or maintains a job history. Live delivery still needs owner verification.

| Stage | Feature | Completion check |
|---|---|---|
| Launch | Privacy, warranty and service terms implemented; booking delivery states and manual fallbacks implemented | Pending owner-run live inbox, spam, WhatsApp and email receipt verification before publishing |
| Phase 3: Technical SEO | Canonical URLs, unique metadata, sitemap, robots, linked business/service/FAQ schema, sharing image, icons and bilingual 404 implemented | Build and export checks pass; production crawl and Search Console checks remain after approved deployment |
| Phase 4: Google readiness | Optional consent-gated GA4, allowlisted events, Search Console HTML verification and validated public Business Profile/review links | Local tests pass; owner must configure accounts, disable conflicting GA4 Enhanced Measurement settings and verify production behavior after approved deployment |
| Phase 5: Service and local landing pages | Eight bilingual service pages and two useful area pages (Sembakkam, Tambaram East/West), booking mapping, metadata, linked schema and sitemap entries | Four listed areas remain drafts until the owner supplies distinctive verified guidance; inspect production indexing after approved deployment |
| Local discovery | Add a verified Google Business Profile link when the owner supplies it | Production URLs and hours match across the site and business listing |
| Easier booking | Symptoms, model number, date and preferred visit windows implemented | Verify live booking receipt; requested times still need business confirmation |
| Operations | Store requests through a protected API, assign reference numbers and add a staff-only dashboard | Staff can track requested, confirmed, assigned, completed and cancelled visits |
| Aftercare | Issue itemised invoices and record replaced parts, warranty expiry and opt-in reminders | Staff can retrieve a replacement record using a job reference |

Keep static hosting for the first three stages. For operations, add a separate API and database or move to server-hosted Next.js. Use staff authentication, role-based access, rate limits and retention rules before storing customer details. Add live availability only after technician calendars and double-booking protection are in place.
