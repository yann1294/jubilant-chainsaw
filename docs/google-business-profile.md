# Google Business Profile links

The owner should supply the public Maps or `g.page` link for the correct Sri Vishnu Repair & Service listing, plus a genuine review request link obtained from that same profile. Set `NEXT_PUBLIC_GOOGLE_BUSINESS_URL` and `NEXT_PUBLIC_GOOGLE_REVIEW_URL` separately. Either can be omitted. The site accepts HTTPS Google Maps, `maps.app.goo.gl`, `g.page`, and the Google review writer URL; other hosts and unsafe URLs are hidden.

When configured, the footer, contact page and reviews page show bilingual **View us on Google** and **Leave a Google review** links. The public profile URL is also added to the business JSON-LD as `sameAs`. The site does not claim that Google has verified the listing and does not invent a rating, review count or Google badge. Domain validation does not confirm the link belongs to this business; the owner must open each link and verify its destination before publication.

Google's [review-link instructions](https://support.google.com/business/answer/16816815) explain how the owner can copy the genuine request link. Ask only customers with a genuine experience; do not offer discounts or other incentives for reviews.

## Production checks

- Open both links from the footer, contact and reviews pages in English and Tamil. Confirm they open the intended listing or review form in a new tab.
- Verify that missing or invalid variables hide the links, and that the structured-data `sameAs` appears only for the verified profile URL.
- Check GA4's `click_google_reviews` and `click_google_business_profile` events only after analytics consent. The event contains a placement label, never the external URL.
