# Analytics events

The site sends manual `page_view` events only after consent. `page_location` is the official www route with its trailing slash, without query or fragment. The title comes from the fixed route metadata. Referrer is a fixed production origin. Other events are allowlisted and contain only the parameters below.

| Event | When sent | Parameters |
| --- | --- | --- |
| `click_call` | A phone link is clicked | `placement` |
| `click_whatsapp` | A WhatsApp link is clicked or the form handoff is confirmed | `placement` |
| `booking_start` | First form change or submit in an attempt | `placement` |
| `booking_request_accepted` | FormSubmit explicitly returns accepted | `placement` |
| `booking_error` | Validation, rejection or uncertain delivery | `placement`, `error_type` from a fixed set |
| `select_service` | Service card or selector chosen | `placement`, `service_index` 0–5 |
| `select_area` | Area chip or selector chosen | `placement`, known neighbourhood |
| `select_brand` | Brand card or selector chosen | `placement`, known brand |
| `language_switch` | Language button clicked | `placement`, `language` (`en` or `ta`) |
| `click_google_reviews` | Configured Google review link clicked | `placement` |
| `click_google_business_profile` | Configured public profile link clicked | `placement` |

Placements are fixed UI locations such as `hero`, `footer`, `contact`, `booking_form` and `mobile_bar`. No event receives names, phone numbers, email addresses, addresses, form contents, models, message bodies, booking references, raw errors or outbound URLs. Invalid values are dropped. Opening WhatsApp or an email draft is not counted as a confirmed booking. Mark `booking_request_accepted` as a GA4 key event only if provider acceptance is a useful business measure; `click_call` and `click_whatsapp` are optional micro-conversions, not confirmed jobs. Google [explains key events here](https://support.google.com/analytics/answer/13128484).

For production tests, use synthetic bookings and inspect Realtime or DebugView and the browser's network payloads. The GA4 account must disable automatic history page views, outbound clicks, form interactions and site search as described in [the setup guide](google-analytics-setup.md).
