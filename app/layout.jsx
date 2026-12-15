import { Shell } from "./views";
import { JsonLd, globalGraph } from "./structured-data";
import { brand, pageMetadata } from "./seo.mjs";
import { siteOrigin } from "./site-config.mjs";
import { googleSiteVerification } from "./google-config.mjs";
import "./style.css";
export const metadata = {
  metadataBase: new URL(siteOrigin()),
  title: { default: brand, template: `%s | ${brand}` },
  description: pageMetadata("/").description,
  applicationName: brand,
  authors: [{ name: brand }],
  publisher: brand,
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
  openGraph: pageMetadata("/").openGraph,
  twitter: pageMetadata("/").twitter,
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }, { url: "/icon-512.png", type: "image/png", sizes: "512x512" }], apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }] },
};
export const viewport = { themeColor: "#182538", colorScheme: "light" };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={globalGraph()} />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
