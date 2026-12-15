import { Services } from "../views";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/services/");
export default function Page() { return <><JsonLd data={pageGraph("/services/")} /><Services /></>; }
