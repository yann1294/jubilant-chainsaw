# Phase 3 SEO and production checklist

## Production URL

- Set `NEXT_PUBLIC_SITE_URL=https://www.srivishnuwasherpro.in` in Vercel for Production, or rely on the identical built-in fallback. The site intentionally rejects preview, localhost and non-www origins for canonical generation.
- Confirm the non-www domain redirects to the www domain. Verify `/book/?service=0&area=Sembakkam&brand=LG` still preselects the form and has `/book/` as its canonical.

## After production deployment

1. Open `/sitemap.xml` and `/robots.txt` at the www domain. Confirm all eleven public URLs have trailing slashes, and that robots references the absolute sitemap URL. Next.js assets must remain crawlable.
2. Inspect the HTML source of every public route. Confirm one canonical pointing to its www URL and a unique title and description. Query parameters on booking links must not affect the canonical.
3. In Google Search Console, verify the www domain property, submit `https://www.srivishnuwasherpro.in/sitemap.xml`, and use URL Inspection for the home, services, areas and booking pages. Request indexing only after the owner approves publication. Monitor indexing and crawl reports.
4. Validate a public URL with Google's Rich Results Test and Schema Markup Validator. Check syntax and business facts; eligibility for any enhanced result is at Google's discretion. The business schema deliberately has no street address, postal code, coordinates or rating. Do not add those until verified.
5. Test the homepage and a few interior URLs in Facebook Sharing Debugger and X Card Validator or equivalent preview tools. Check that the 1200×630 image, text and URLs display correctly.
6. Open the built site on desktop and a narrow phone. Check English and Tamil text, menu keyboard use, internal links, booking query prefills and 404 handling. Confirm an unknown URL returns HTTP 404 from Vercel, not just a 404-looking page with HTTP 200.
7. Run `npm test`, `npm run build`, then `npm run test:export` before deployment. Inspect `out/` for all routes and assets. Verify direct loads of nested routes after deployment.

## Information needed from the business owner

- Verify the exact public business name, phone numbers, email, operating hours, Sembakkam base and current service coverage.
- Decide whether a real public street address and postal code may be published. Until then, local business data describes only the verified locality and country; Google may not show a local business rich result.
- Provide a verified Google Business Profile URL if one exists. Do not invent a profile or social links.
- Verify service descriptions, prices, the ₹199 inspection waiver and replacement-parts warranty before launch.
- Complete the live FormSubmit, WhatsApp and email delivery checks in `docs/booking-delivery-checklist.md`.
- Review privacy, warranty and service terms in `docs/policy-map.md` with the appropriate owner or adviser.

Tamil is a client-side language choice on the same URLs. There are no separately accessible Tamil pages, so no Tamil canonical or hreflang URLs are published. FAQ structured data mirrors visible English questions; it does not guarantee a FAQ rich result. Customer testimonials have no aggregate rating markup.
