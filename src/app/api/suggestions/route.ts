import type { NextRequest } from "next/server";

import { catalog, getSuggestions } from "@/lib/catalog";

export function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query") ?? "";

  return Response.json({ suggestions: getSuggestions(catalog, query) });
}
