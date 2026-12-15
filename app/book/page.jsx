import { Book } from "../views";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/book/");
export default function Page() { return <><JsonLd data={pageGraph("/book/")} /><Book /></>; }
