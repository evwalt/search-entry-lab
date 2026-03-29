import { SearchEntryLab } from "@/components/search-entry-lab";
import {
  buildFacetOptions,
  catalog,
  parseSearchFilters,
  searchCatalog,
} from "@/lib/catalog";

type SearchParamValue = string | string[] | undefined;

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, SearchParamValue>>;
}) {
  const filters = parseSearchFilters(await searchParams);
  const initialResults = searchCatalog(catalog, filters);
  const facets = buildFacetOptions(catalog);

  return (
    <SearchEntryLab
      facets={facets}
      initialFilters={filters}
      initialResults={initialResults}
    />
  );
}
