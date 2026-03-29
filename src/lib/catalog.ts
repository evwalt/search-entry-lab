import type {
  FacetOption,
  PriceBand,
  Product,
  SearchFilters,
  SearchResponse,
  SearchResultItem,
  SortOption,
} from "@/types/catalog";

const DEFAULT_FILTERS: SearchFilters = {
  query: "",
  sport: "all",
  brand: "all",
  price: "all",
  sort: "relevance",
};

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "relevance", label: "Best match" },
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export const catalog: Product[] = [
  {
    id: "trail-1",
    name: "Summit Sprint Trail Runner",
    brand: "Northline",
    sport: "Running",
    category: "Shoes",
    price: 128,
    rating: 4.8,
    reviews: 214,
    inventoryStatus: "In stock",
    badge: "Core Web Vital pick",
    description:
      "Responsive trail runner built for mixed terrain, quick transitions, and all-weather grip.",
    colors: ["Clay", "Pine", "Sand"],
    searchTerms: ["trail", "all terrain", "breathable", "outdoor"],
  },
  {
    id: "run-2",
    name: "AeroFlex Tempo Trainer",
    brand: "Apex Motion",
    sport: "Running",
    category: "Shoes",
    price: 96,
    rating: 4.6,
    reviews: 167,
    inventoryStatus: "In stock",
    badge: "Fast delivery",
    description:
      "A lightweight daily trainer tuned for responsive road mileage and easy filtering by size and color.",
    colors: ["Sunrise", "Slate"],
    searchTerms: ["tempo", "road", "daily trainer", "lightweight"],
  },
  {
    id: "basket-1",
    name: "Launch Arc Indoor Ball",
    brand: "Crest Court",
    sport: "Basketball",
    category: "Equipment",
    price: 44,
    rating: 4.7,
    reviews: 89,
    inventoryStatus: "In stock",
    badge: "Popular search",
    description:
      "Indoor game ball with high-grip composite cover and reliable bounce for rec or league play.",
    colors: ["Amber"],
    searchTerms: ["indoor", "grip", "game ball", "court"],
  },
  {
    id: "basket-2",
    name: "Baseline Pocket Short",
    brand: "Apex Motion",
    sport: "Basketball",
    category: "Apparel",
    price: 38,
    rating: 4.4,
    reviews: 72,
    inventoryStatus: "Low stock",
    badge: "Low inventory",
    description:
      "Breathable training short with secure zip pockets and a comfortable drawcord waist.",
    colors: ["Obsidian", "Bone"],
    searchTerms: ["shorts", "training", "pockets", "light"],
  },
  {
    id: "fit-1",
    name: "ForgeCast Kettlebell 35",
    brand: "Peak Form",
    sport: "Training",
    category: "Strength",
    price: 72,
    rating: 4.9,
    reviews: 201,
    inventoryStatus: "In stock",
    badge: "Top rated",
    description:
      "Powder-coated kettlebell designed for circuit sessions, home gyms, and reliable grip comfort.",
    colors: ["Graphite"],
    searchTerms: ["strength", "gym", "home fitness", "conditioning"],
  },
  {
    id: "fit-2",
    name: "Velocity Resistance Kit",
    brand: "Peak Form",
    sport: "Training",
    category: "Accessories",
    price: 49,
    rating: 4.5,
    reviews: 131,
    inventoryStatus: "In stock",
    badge: "Bundle ready",
    description:
      "Portable resistance system with five bands, anchors, and guided workouts for quick sessions.",
    colors: ["Coral", "Black"],
    searchTerms: ["bands", "portable", "resistance", "travel"],
  },
  {
    id: "golf-1",
    name: "Fairway Finder Rangefinder",
    brand: "Greenline",
    sport: "Golf",
    category: "Tech",
    price: 179,
    rating: 4.7,
    reviews: 153,
    inventoryStatus: "In stock",
    badge: "Premium tech",
    description:
      "Pin-lock rangefinder with vibration confirmation and bright optics for fast yardage checks.",
    colors: ["Ivory", "Forest"],
    searchTerms: ["yardage", "distance", "golf tech", "optics"],
  },
  {
    id: "golf-2",
    name: "Clubhouse Quarter Zip",
    brand: "Field Theory",
    sport: "Golf",
    category: "Apparel",
    price: 88,
    rating: 4.3,
    reviews: 64,
    inventoryStatus: "Low stock",
    badge: "New drop",
    description:
      "Lightweight layer with stretch comfort for early tee times and polished clubhouse transitions.",
    colors: ["Cream", "Moss"],
    searchTerms: ["layer", "quarter zip", "stretch", "outerwear"],
  },
  {
    id: "camp-1",
    name: "Ridgeline Day Pack 24L",
    brand: "Northline",
    sport: "Outdoor",
    category: "Packs",
    price: 110,
    rating: 4.8,
    reviews: 146,
    inventoryStatus: "In stock",
    badge: "Adventure essential",
    description:
      "Streamlined day pack with hydration sleeve, stash pockets, and durable ripstop construction.",
    colors: ["Moss", "Sand"],
    searchTerms: ["hiking", "pack", "hydration", "trail gear"],
  },
  {
    id: "camp-2",
    name: "Thermal Camp Bottle 32oz",
    brand: "Field Theory",
    sport: "Outdoor",
    category: "Accessories",
    price: 32,
    rating: 4.6,
    reviews: 119,
    inventoryStatus: "In stock",
    badge: "Value pick",
    description:
      "Double-wall insulated bottle that stays cold on long hikes, sidelines, and commute days.",
    colors: ["Terracotta", "Steel"],
    searchTerms: ["bottle", "hydration", "insulated", "sideline"],
  },
  {
    id: "soccer-1",
    name: "Precision Strike Boot",
    brand: "Crest Court",
    sport: "Soccer",
    category: "Shoes",
    price: 142,
    rating: 4.5,
    reviews: 108,
    inventoryStatus: "In stock",
    badge: "Match day",
    description:
      "Firm-ground boot with textured strike zones and secure heel lockdown for quick cuts.",
    colors: ["Volt", "Black"],
    searchTerms: ["cleats", "firm ground", "control", "match"],
  },
  {
    id: "soccer-2",
    name: "Touchline Training Cone Set",
    brand: "Peak Form",
    sport: "Soccer",
    category: "Equipment",
    price: 26,
    rating: 4.2,
    reviews: 58,
    inventoryStatus: "In stock",
    badge: "Coach favorite",
    description:
      "Flexible marker cones and carry strap for drills, clinics, and team training setups.",
    colors: ["Orange"],
    searchTerms: ["drills", "coaching", "practice", "team"],
  },
];

function normalize(text: string) {
  return text.trim().toLowerCase();
}

function getPriceMatch(price: number, band: PriceBand) {
  switch (band) {
    case "under-50":
      return price < 50;
    case "50-100":
      return price >= 50 && price <= 100;
    case "100-150":
      return price > 100 && price <= 150;
    case "150-plus":
      return price > 150;
    default:
      return true;
  }
}

function scoreProduct(product: Product, query: string) {
  if (!query) {
    return 1;
  }

  const fields = [
    { value: product.name, score: 6 },
    { value: product.brand, score: 4 },
    { value: product.sport, score: 3 },
    { value: product.category, score: 3 },
    { value: product.description, score: 2 },
    { value: product.searchTerms.join(" "), score: 2 },
  ];

  return query
    .split(/\s+/)
    .filter(Boolean)
    .reduce((total, token) => {
      const tokenScore = fields.reduce((fieldTotal, field) => {
        const normalizedField = normalize(field.value);
        if (normalizedField.startsWith(token)) {
          return fieldTotal + field.score + 1;
        }
        if (normalizedField.includes(token)) {
          return fieldTotal + field.score;
        }
        return fieldTotal;
      }, 0);

      return total + tokenScore;
    }, 0);
}

function sortItems(items: SearchResultItem[], sort: SortOption) {
  const sorted = [...items];

  sorted.sort((left, right) => {
    if (sort === "price-asc") {
      return left.price - right.price || right.relevance - left.relevance;
    }
    if (sort === "price-desc") {
      return right.price - left.price || right.relevance - left.relevance;
    }
    if (sort === "rating") {
      return right.rating - left.rating || right.relevance - left.relevance;
    }

    return (
      right.relevance - left.relevance ||
      right.rating - left.rating ||
      left.price - right.price
    );
  });

  return sorted;
}

export function parseSearchFilters(params: Record<string, string | string[] | undefined>): SearchFilters {
  const getValue = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] ?? "" : value ?? "";

  const price = getValue(params.price) as PriceBand;
  const sort = getValue(params.sort) as SortOption;

  return {
    query: getValue(params.query),
    sport: getValue(params.sport) || DEFAULT_FILTERS.sport,
    brand: getValue(params.brand) || DEFAULT_FILTERS.brand,
    price: ["all", "under-50", "50-100", "100-150", "150-plus"].includes(price)
      ? price
      : DEFAULT_FILTERS.price,
    sort: ["relevance", "price-asc", "price-desc", "rating"].includes(sort)
      ? sort
      : DEFAULT_FILTERS.sort,
  };
}

export function filtersToQueryString(filters: SearchFilters) {
  const params = new URLSearchParams();

  if (filters.query.trim()) {
    params.set("query", filters.query.trim());
  }
  if (filters.sport !== "all") {
    params.set("sport", filters.sport);
  }
  if (filters.brand !== "all") {
    params.set("brand", filters.brand);
  }
  if (filters.price !== "all") {
    params.set("price", filters.price);
  }
  if (filters.sort !== "relevance") {
    params.set("sort", filters.sort);
  }

  return params.toString();
}

export function searchCatalog(products: Product[], filters: SearchFilters): SearchResponse {
  const query = normalize(filters.query);

  const withScores = products
    .map((product) => ({ product, relevance: scoreProduct(product, query) }))
    .filter(({ product, relevance }) => {
      if (query && relevance === 0) {
        return false;
      }
      if (filters.sport !== "all" && product.sport !== filters.sport) {
        return false;
      }
      if (filters.brand !== "all" && product.brand !== filters.brand) {
        return false;
      }
      if (!getPriceMatch(product.price, filters.price)) {
        return false;
      }
      return true;
    })
    .map(({ product, relevance }) => ({ ...product, relevance }));

  const items = sortItems(withScores, filters.sort);
  const avgRating =
    items.length > 0
      ? (items.reduce((total, item) => total + item.rating, 0) / items.length).toFixed(1)
      : "0.0";

  return {
    items,
    meta: {
      total: items.length,
      avgRating,
      inventoryHealthy: items.filter((item) => item.inventoryStatus === "In stock").length,
    },
  };
}

export function getSuggestions(products: Product[], query: string) {
  const normalized = normalize(query);
  if (!normalized) {
    return [];
  }

  const options = products.flatMap((product) => [
    product.name,
    product.brand,
    `${product.sport} ${product.category}`,
    ...product.searchTerms,
  ]);

  return [...new Set(options)]
    .filter((option) => normalize(option).includes(normalized))
    .sort((left, right) => left.length - right.length)
    .slice(0, 6);
}

function facetFrom(products: Product[], key: "brand" | "sport"): FacetOption[] {
  const map = new Map<string, number>();

  products.forEach((product) => {
    const current = map.get(product[key]) ?? 0;
    map.set(product[key], current + 1);
  });

  return [...map.entries()]
    .sort((left, right) => left[0].localeCompare(right[0]))
    .map(([value, count]) => ({ value, count, label: value }));
}

export function buildFacetOptions(products: Product[]) {
  return {
    sports: facetFrom(products, "sport"),
    brands: facetFrom(products, "brand"),
    prices: [
      { value: "all", label: "Any price", count: products.length },
      { value: "under-50", label: "Under $50", count: products.filter((item) => item.price < 50).length },
      { value: "50-100", label: "$50 - $100", count: products.filter((item) => item.price >= 50 && item.price <= 100).length },
      { value: "100-150", label: "$100 - $150", count: products.filter((item) => item.price > 100 && item.price <= 150).length },
      { value: "150-plus", label: "$150+", count: products.filter((item) => item.price > 150).length },
    ],
    sorts: SORT_OPTIONS,
  };
}

export function getDefaultFilters() {
  return DEFAULT_FILTERS;
}
