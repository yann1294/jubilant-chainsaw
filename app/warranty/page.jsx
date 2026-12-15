import { Policy } from "../policies";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/warranty/");
export default function Page() { return <><JsonLd data={pageGraph("/warranty/")} /><Policy kind="warranty" /></>; }
