import { notFound } from "next/navigation";
import { publishedLocations, locationBySlug } from "../../landing-data.mjs";
import { landingMetadata, landingGraph } from "../../landing-seo.mjs";
import { JsonLd } from "../../structured-data";
import { AreaDetail } from "../../landing-views";

export const dynamicParams = false;
export function generateStaticParams() { return publishedLocations.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const item = locationBySlug((await params).slug);
  return item ? landingMetadata(item, "area") : {};
}
export default async function Page({ params }) {
  const item = locationBySlug((await params).slug);
  if (!item) notFound();
  return <><JsonLd data={landingGraph(item, "area")} /><AreaDetail item={item} /></>;
}
