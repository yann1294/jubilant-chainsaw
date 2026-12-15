import { About } from "../views";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/about/");
export default function Page() { return <><JsonLd data={pageGraph("/about/")} /><About /></>; }
