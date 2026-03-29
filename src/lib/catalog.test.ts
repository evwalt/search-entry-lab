import { catalog, getSuggestions, searchCatalog } from "@/lib/catalog";

describe("catalog search", () => {
  it("returns relevance-ranked results for a query", () => {
    const response = searchCatalog(catalog, {
      brand: "all",
      price: "all",
      query: "trail runner",
      sort: "relevance",
      sport: "all",
    });

    expect(response.items[0]?.name).toBe("Summit Sprint Trail Runner");
  });

  it("applies brand and price filters together", () => {
    const response = searchCatalog(catalog, {
      brand: "Peak Form",
      price: "under-50",
      query: "",
      sort: "relevance",
      sport: "all",
    });

    expect(response.items).toHaveLength(2);
    expect(response.items.every((item) => item.brand === "Peak Form")).toBe(true);
  });

  it("returns suggestions from multiple searchable fields", () => {
    expect(getSuggestions(catalog, "pack")).toContain("Ridgeline Day Pack 24L");
  });
});
