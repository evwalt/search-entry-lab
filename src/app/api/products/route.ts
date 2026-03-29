import type { NextRequest } from "next/server";

import { catalog, parseSearchFilters, searchCatalog } from "@/lib/catalog";

export function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams.entries());
  const filters = parseSearchFilters(params);

  return Response.json(searchCatalog(catalog, filters));
}
