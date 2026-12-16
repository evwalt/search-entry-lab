"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import styles from "./search-entry-lab.module.scss";
import { SearchCombobox } from "@/components/search-combobox";
import { StoreProvider } from "@/components/store-provider";
import { filtersToQueryString } from "@/lib/catalog";
import { useAppDispatch, useAppSelector } from "@/store";
import {
  clearFilters,
  closeMobileFilters,
  rememberQuery,
  setBrand,
  setPrice,
  setQuery,
  setSort,
  setSport,
  setView,
  toggleMobileFilters,
} from "@/store/search-ui-slice";
import type { FacetOption, SearchFilters, SearchResponse } from "@/types/catalog";

type SearchEntryLabProps = {
  facets: {
    sports: FacetOption[];
    brands: FacetOption[];
    prices: FacetOption[];
    sorts: Array<{ value: SearchFilters["sort"]; label: string }>;
  };
  initialFilters: SearchFilters;
  initialResults: SearchResponse;
};

export function SearchEntryLab(props: SearchEntryLabProps) {
  return (
    <StoreProvider preloadedFilters={props.initialFilters}>
      <SearchEntryLabInner {...props} />
    </StoreProvider>
  );
}

function SearchEntryLabInner({ facets, initialResults }: SearchEntryLabProps) {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.searchUi.filters);
  const mobileFiltersOpen = useAppSelector((state) => state.searchUi.mobileFiltersOpen);
  const recentQueries = useAppSelector((state) => state.searchUi.recentQueries);
  const view = useAppSelector((state) => state.searchUi.view);
  const pathname = usePathname();
  const router = useRouter();

  const [results, setResults] = useState(initialResults);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const initialLoad = useRef(true);

  useEffect(() => {
    const queryString = filtersToQueryString(filters);
    const url = queryString ? `${pathname}?${queryString}` : pathname;
    router.replace(url, { scroll: false });

    if (initialLoad.current) {
      initialLoad.current = false;
      return;
    }

    const controller = new AbortController();

    fetch(`/api/products?${queryString}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Unable to load products");
        }
        return (await response.json()) as SearchResponse;
      })
      .then((payload) => {
        setResults(payload);
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
      });

    return () => controller.abort();
  }, [filters, pathname, router]);

  useEffect(() => {
    const query = filters.query.trim();
    if (!query) {
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      fetch(`/api/suggestions?query=${encodeURIComponent(query)}`, {
        signal: controller.signal,
      })
        .then(async (response) => {
          if (!response.ok) {
            throw new Error("Unable to load suggestions");
          }
          return (await response.json()) as { suggestions: string[] };
        })
        .then((payload) => setSuggestions(payload.suggestions))
        .catch((error: unknown) => {
          if (error instanceof Error && error.name === "AbortError") {
            return;
          }
          setSuggestions([]);
        });
    }, 180);

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [filters.query]);

  const activeFilters = useMemo(
    () => [filters.sport, filters.brand, filters.price].filter((item) => item !== "all").length,
    [filters.brand, filters.price, filters.sport],
  );
  const totalProducts = facets.prices[0]?.count ?? results.meta.total;

  const resultClassName = view === "grid" ? styles.resultGrid : styles.resultList;

  return (
    <main className={styles.shell}>
      <div className={styles.frame}>
        <section className={styles.hero}>
          <div className={styles.eyebrow}>Search UI concept for retail navigation teams</div>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 className={styles.title}>Search Entry Lab</h1>
              <p className={styles.lede}>
                A compact, results-first sporting goods discovery experience built to show how a
                modern navigation and search entry can feel fast, shareable, and easy to refine.
              </p>
              <div className={styles.navTags}>
                {[`${totalProducts} seeded products`, "SSR entry", "REST suggestions", "Faceted UX"].map((tag) => (
                  <span className={styles.navTag} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className={styles.heroSide}>
              <div className={styles.metrics}>
                <div className={styles.metricCard}>
                  <div className={styles.metricLabel}>Showing</div>
                  <span className={styles.metricValue}>{results.meta.total}</span>
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricLabel}>Catalog size</div>
                  <span className={styles.metricValue}>{totalProducts}</span>
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricLabel}>Avg rating</div>
                  <span className={styles.metricValue}>{results.meta.avgRating}</span>
                </div>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureTitle}>Design choices</div>
                <div className={styles.featureList}>
                  <span>Compact controls up top</span>
                  <span>Expandable filters instead of a dominant sidebar</span>
                  <span>Results take the main visual focus</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.controlPanel}>
          <div className={styles.searchGrid}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Search</span>
              <SearchCombobox
                label="Search catalog"
                onChange={(value) => {
                  dispatch(setQuery(value));
                  if (!value.trim()) {
                    setSuggestions([]);
                  }
                }}
                onSelect={(value) => {
                  dispatch(setQuery(value));
                  dispatch(rememberQuery(value));
                }}
                placeholder="Search shoes, brands, packs, or drill gear"
                recentQueries={recentQueries}
                suggestions={suggestions}
                value={filters.query}
              />
            </div>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Sport</span>
              <select
                className={styles.select}
                onChange={(event) => dispatch(setSport(event.target.value))}
                value={filters.sport}
              >
                <option value="all">All sports</option>
                {facets.sports.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Brand</span>
              <select
                className={styles.select}
                onChange={(event) => dispatch(setBrand(event.target.value))}
                value={filters.brand}
              >
                <option value="all">All brands</option>
                {facets.brands.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Sort</span>
              <select
                className={styles.select}
                onChange={(event) => dispatch(setSort(event.target.value as SearchFilters["sort"]))}
                value={filters.sort}
              >
                {facets.sorts.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <div className={styles.toolbar}>
              <button className={styles.mobileButton} onClick={() => dispatch(toggleMobileFilters())} type="button">
                {mobileFiltersOpen ? "Hide more" : `More filters${activeFilters ? ` (${activeFilters})` : ""}`}
              </button>
              <button className={styles.clearButton} onClick={() => dispatch(clearFilters())} type="button">
                Reset
              </button>
            </div>
          </div>

          <div className={styles.chipRow}>
            <span className={`${styles.chip} ${styles.chipStrong}`}>SSR first paint</span>
            <span className={styles.chip}>REST route handlers</span>
            <span className={styles.chip}>Redux Toolkit state</span>
            <span className={styles.chip}>React 19 + Next.js 16</span>
          </div>

          <div
            className={`${styles.filtersTray} ${mobileFiltersOpen ? styles.filtersTrayOpen : styles.filtersTrayClosed}`.trim()}
          >
            <div className={styles.filtersGroup}>
              <div className={styles.filtersHeading}>Price</div>
              <div className={styles.filterPills}>
                {facets.prices.map((option) => (
                  <button
                    className={`${styles.filterPill} ${filters.price === option.value ? styles.filterPillActive : ""}`.trim()}
                    key={option.value}
                    onClick={() => dispatch(setPrice(option.value as SearchFilters["price"]))}
                    type="button"
                  >
                    <span>{option.label}</span>
                    <strong>{option.count}</strong>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filtersGroup}>
              <div className={styles.filtersHeading}>Quick browse</div>
              <div className={styles.filterPills}>
                {facets.sports.map((option) => (
                  <button
                    className={`${styles.filterPill} ${filters.sport === option.value ? styles.filterPillActive : ""}`.trim()}
                    key={option.value}
                    onClick={() => dispatch(setSport(option.value))}
                    type="button"
                  >
                    <span>{option.label}</span>
                    <strong>{option.count}</strong>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.trayActions}>
              <button className={styles.clearButton} onClick={() => dispatch(closeMobileFilters())} type="button">
                Close filters
              </button>
            </div>
          </div>
        </section>

        <section className={styles.results}>
          <div className={styles.resultsHeader}>
            <div>
              <div className={styles.resultsLabel}>Results</div>
              <h2>
                {results.meta.total} catalog matches {filters.query ? `for "${filters.query}"` : "across the assortment"}
              </h2>
            </div>
            <div className={styles.viewToggle}>
              <button onClick={() => dispatch(setView("grid"))} type="button">
                Grid
              </button>
              <button onClick={() => dispatch(setView("list"))} type="button">
                List
              </button>
            </div>
          </div>

          <div className={styles.resultsMeta}>
            <span>Search response loaded from route handlers.</span>
            <span className={styles.dot} />
            <span>{activeFilters} active filter{activeFilters === 1 ? "" : "s"}</span>
            <span className={styles.dot} />
            <span>{totalProducts} total demo products available</span>
          </div>

          {results.items.length === 0 ? (
            <div className={styles.emptyState}>
              No products match the current combination. Try clearing a filter or broadening the query.
            </div>
          ) : (
            <div className={resultClassName}>
              {results.items.map((item) => (
                <article
                  className={`${styles.resultCard} ${view === "list" ? styles.resultCardList : ""}`.trim()}
                  key={item.id}
                >
                    <div>
                      <div className={styles.badgeRow}>
                        <span className={styles.badge}>{item.badge}</span>
                        <span className={item.inventoryStatus === "In stock" ? styles.inventoryHealthy : undefined}>
                          {item.inventoryStatus}
                        </span>
                      </div>
                      <div className={styles.priceRow}>
                        <div>
                          <div className={styles.productTitle}>{item.name}</div>
                          <div className={styles.productMeta}>
                            {item.brand} · {item.sport} · {item.category}
                          </div>
                        </div>
                        <div className={styles.price}>${item.price}</div>
                      </div>
                      <p className={styles.productText}>{item.description}</p>
                    </div>

                    <div className={styles.resultStats}>
                      <span>{item.rating.toFixed(1)} rating</span>
                      <span className={styles.dot} />
                      <span>{item.reviews} reviews</span>
                      <span className={styles.dot} />
                      <span>{item.colors.join(", ")}</span>
                    </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
