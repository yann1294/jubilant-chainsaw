# Policy map — internal owner review

Site audit on 2026-12-05: seven App Router pages existed. `app/views.jsx` used FormSubmit AJAX, `wa.me`, `mailto:`, and `tel:`. The only explicit browser persistence is `localStorage["sv-lang"]` for language. No analytics scripts or cookies are configured in this project. Booking inputs stay in React state in the open page. Static assets and hosting may create provider logs outside this repository; provider retention and access practices are unknown. No live requests were sent during implementation.

| Policy | What customers need to know | Confirmed by business | Where shown | Owner decisions / professional review |
|---|---|---|---|---|
| Privacy | Fields requested; purpose; FormSubmit to inbox; WhatsApp and email handoffs; language preference; how to ask about correction or deletion | Business identity, Sembakkam/South Chennai, phone, email | `/privacy/`, footer, booking form | Confirm inbox handling, who has access, retention, response process and hosting/FormSubmit/WhatsApp/email provider practices. Get India privacy-law review before publishing. |
| Warranty | One year on replaced spare parts; contact options; useful service details | One-year warranty on replaced spare parts | `/warranty/`, footer, booking form, service terms | Confirm warranty start date, labour coverage, repeat-visit charges, claim handling and any documented exclusions or remedies. Review under consumer law. |
| Service, pricing and cancellation | Request → confirmed visit → ₹199 inspection → separate labour/parts quote → approval → repair; fee waiver; estimate ranges; contact to reschedule or cancel | ₹199 fully waived on repair; separate quote before work; requested time needs confirmation; daily 9 AM–7 PM IST | `/service-terms/`, footer, booking form, inspection offer | Confirm cancellation penalties or none, refunds, taxes, arrival time commitments, price-range basis and whether current ranges are approved. |

## Booking data flow

- FormSubmit: name, phone, neighbourhood, brand, service, optional machine type, symptoms, error code, model, date/window and issue details are POSTed to `formsubmit.co/ajax/…`; FormSubmit may forward them to the business email. HTTP acceptance is not proof of inbox delivery.
- WhatsApp: the same validated details become a prepared `wa.me` message after a disclosure prompt. The customer must press Send. The destination is the primary number only.
- Email app: the same validated details become a `mailto:` draft. The customer must press Send.
- Phone: the customer initiates a call through their phone service. The alternate number is phone-only.
- Site storage: only `sv-lang` in local storage. Booking details are not added to internal URLs, local storage, analytics or logs by this code. The website asks only for neighbourhood; exact address is collected in follow-up.

## Official sources checked (2026-12-05)

- [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf), enacted 11 August 2023; commencement depends on notification.
- [MeitY commencement notification G.S.R. 843(E)](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf), 13 November 2025. The main processing, notice and rights provisions are scheduled for eighteen months after Gazette publication; some provisions commenced on publication and others after one year. Check exact Gazette publication date and applicability with counsel.
- [Digital Personal Data Protection Rules, 2025, G.S.R. 846(E)](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf), 13 November 2025; staged commencement at publication, one year and eighteen months. Counsel should review notice, request handling and provider arrangements.
- [Consumer Protection Act, 2019](https://www.indiacode.nic.in/indiacode/handle/123456789/15256?sam_handle=123456789%2F1362&view_type=browse), enacted 9 August 2019; India Code records commencement information. Have counsel review warranty, pricing and cancellation disclosures.

This is a product content map, not a legal compliance assessment.
