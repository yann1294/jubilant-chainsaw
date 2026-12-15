import { Policy } from "../policies";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/privacy/");
export default function Page() { return <><JsonLd data={pageGraph("/privacy/")} /><Policy kind="privacy" /></>; }
