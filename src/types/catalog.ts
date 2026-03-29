export type SortOption = "relevance" | "price-asc" | "price-desc" | "rating";
export type PriceBand = "all" | "under-50" | "50-100" | "100-150" | "150-plus";

export type SearchFilters = {
  query: string;
  sport: string;
  brand: string;
  price: PriceBand;
  sort: SortOption;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  sport: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  inventoryStatus: "In stock" | "Low stock";
  badge: string;
  description: string;
  colors: string[];
  searchTerms: string[];
};

export type SearchResultItem = Product & {
  relevance: number;
};

export type FacetOption = {
  value: string;
  label: string;
  count: number;
};

export type SearchResponse = {
  items: SearchResultItem[];
  meta: {
    total: number;
    avgRating: string;
    inventoryHealthy: number;
  };
};
