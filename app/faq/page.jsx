import { Faq } from "../views";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/faq/");
export default function Page() { return <><JsonLd data={pageGraph("/faq/")} /><Faq /></>; }
