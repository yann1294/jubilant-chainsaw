import { notFound } from "next/navigation";
import { publishedServices, serviceBySlug } from "../../landing-data.mjs";
import { landingMetadata, landingGraph } from "../../landing-seo.mjs";
import { JsonLd } from "../../structured-data";
import { ServiceDetail } from "../../landing-views";

export const dynamicParams = false;
export function generateStaticParams() { return publishedServices.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const item = serviceBySlug((await params).slug);
  return item ? landingMetadata(item, "service") : {};
}
export default async function Page({ params }) {
  const item = serviceBySlug((await params).slug);
  if (!item) notFound();
  return <><JsonLd data={landingGraph(item, "service")} /><ServiceDetail item={item} /></>;
}
