# Google Search Console setup

1. Prefer a **Domain property** for `srivishnuwasherpro.in`. Verify it with Google's DNS TXT record at the domain's DNS provider. This covers www and non-www. DNS setup is an owner action and is not performed by the website build.
2. For an optional **URL-prefix property** at `https://www.srivishnuwasherpro.in/`, choose the HTML tag method. Put only the token from the `content` attribute into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` for the production build. Leave it empty otherwise. The Metadata API omits the tag when empty or malformed.
3. After approved deployment, inspect the home page source for the exact `google-site-verification` meta tag, then click Verify in Search Console. Keep the tag in place while that verification method is used.
4. Submit `https://www.srivishnuwasherpro.in/sitemap.xml` in the Sitemaps report. Inspect `/robots.txt`, the sitemap, and the canonical of the home, services, areas, booking and policy pages. Check that non-www redirects to www and that booking query parameters canonicalize to `/book/`.
5. Use URL Inspection and indexing reports to find crawl errors, exclusions and 404s. Confirm an unknown production URL returns HTTP 404 and displays the custom page.

Google's [ownership verification guide](https://support.google.com/webmasters/answer/9008080) says HTML tags work for URL-prefix properties, while [Domain properties](https://support.google.com/webmasters/answer/10431861) require DNS verification.
