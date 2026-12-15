import { Areas } from "../views";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/areas/");
export default function Page() { return <><JsonLd data={pageGraph("/areas/")} /><Areas /></>; }
