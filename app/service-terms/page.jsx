import { Policy } from "../policies";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/service-terms/");
export default function Page() { return <><JsonLd data={pageGraph("/service-terms/")} /><Policy kind="terms" /></>; }
