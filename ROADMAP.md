# Sri Vishnu feature roadmap

The site currently exports eleven static pages. FormSubmit is configured to forward requests by email, while WhatsApp opens a prepared message. Neither method reserves a time slot or maintains a job history. Live delivery still needs owner verification.

| Stage | Feature | Completion check |
|---|---|---|
| Launch | Privacy, warranty and service terms implemented; booking delivery states and manual fallbacks implemented | Pending owner-run live inbox, spam, WhatsApp and email receipt verification before publishing |
| Local discovery | Add canonical URLs, sitemap, LocalBusiness data and a verified Google Business Profile link | Production URLs and hours match across the site and business listing |
| Easier booking | Symptoms, model number, date and preferred visit windows implemented | Verify live booking receipt; requested times still need business confirmation |
| Operations | Store requests through a protected API, assign reference numbers and add a staff-only dashboard | Staff can track requested, confirmed, assigned, completed and cancelled visits |
| Aftercare | Issue itemised invoices and record replaced parts, warranty expiry and opt-in reminders | Staff can retrieve a replacement record using a job reference |

Keep static hosting for the first three stages. For operations, add a separate API and database or move to server-hosted Next.js. Use staff authentication, role-based access, rate limits and retention rules before storing customer details. Add live availability only after technician calendars and double-booking protection are in place.
