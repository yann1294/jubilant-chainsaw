import { Home } from "./views";
import { Book } from "./booking";
import { pageMetadata } from "./seo.mjs";
import { JsonLd, pageGraph } from "./structured-data";
export const metadata = pageMetadata("/");
export default function Page() {
  return <><JsonLd data={pageGraph("/")} /><Home /><Book embedded /></>;
}
