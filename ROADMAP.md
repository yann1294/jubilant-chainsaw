# Sri Vishnu feature roadmap

The site currently exports seven static pages. FormSubmit forwards requests by email. WhatsApp opens a prepared message. Neither reserves a time slot or maintains a job history.

| Stage | Feature | Completion check |
|---|---|---|
| Launch | Verify the business inbox and WhatsApp, publish fee and warranty terms, add a privacy notice | Test requests reach the business and customers understand when a visit is confirmed |
| Local discovery | Add canonical URLs, sitemap, LocalBusiness data and a verified Google Business Profile link | Production URLs and hours match across the site and business listing |
| Easier booking | Add symptom shortcuts, model number and preferred visit windows | An OE error or noisy spin leads to a prefilled request without promising availability |
| Operations | Store requests through a protected API, assign reference numbers and add a staff-only dashboard | Staff can track requested, confirmed, assigned, completed and cancelled visits |
| Aftercare | Issue itemised invoices and record replaced parts, warranty expiry and opt-in reminders | Staff can retrieve a replacement record using a job reference |

Keep static hosting for the first three stages. For operations, add a separate API and database or move to server-hosted Next.js. Use staff authentication, role-based access, rate limits and retention rules before storing customer details. Add live availability only after technician calendars and double-booking protection are in place.
