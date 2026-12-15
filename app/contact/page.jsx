import { ContactPage } from "../views";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/contact/");
export default function Page() { return <><JsonLd data={pageGraph("/contact/")} /><ContactPage /></>; }
