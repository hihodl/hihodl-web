import { Overview } from "@/components/app/spaces/Overview";

/** The hub; `?view=` opens one of its screens (brands, brand, events, sells, pay, inspired, needs). */
export default async function SpacesOverviewPage(props: { searchParams: Promise<{ view?: string; brand?: string }> }) {
  const searchParams = await props.searchParams;
  return <Overview view={searchParams.view ?? null} brand={searchParams.brand ?? null} />;
}
