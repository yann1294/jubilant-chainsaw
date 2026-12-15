import { Reviews } from "../views";
import { pageMetadata } from "../seo.mjs";
import { JsonLd, pageGraph } from "../structured-data";
export const metadata = pageMetadata("/reviews/");
export default function Page() { return <><JsonLd data={pageGraph("/reviews/")} /><Reviews /></>; }
