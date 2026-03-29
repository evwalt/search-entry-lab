import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { getDefaultFilters } from "@/lib/catalog";
import type { SearchFilters } from "@/types/catalog";

export type SearchUiState = {
  filters: SearchFilters;
  mobileFiltersOpen: boolean;
  view: "grid" | "list";
  recentQueries: string[];
};

const initialState: SearchUiState = {
  filters: getDefaultFilters(),
  mobileFiltersOpen: false,
  view: "grid",
  recentQueries: [],
};

const searchUiSlice = createSlice({
  name: "searchUi",
  initialState,
  reducers: {
    hydrateSearchUi(state, action: PayloadAction<SearchFilters>) {
      state.filters = action.payload;
    },
    setQuery(state, action: PayloadAction<string>) {
      state.filters.query = action.payload;
    },
    setSport(state, action: PayloadAction<string>) {
      state.filters.sport = action.payload;
    },
    setBrand(state, action: PayloadAction<string>) {
      state.filters.brand = action.payload;
    },
    setPrice(state, action: PayloadAction<SearchFilters["price"]>) {
      state.filters.price = action.payload;
    },
    setSort(state, action: PayloadAction<SearchFilters["sort"]>) {
      state.filters.sort = action.payload;
    },
    clearFilters(state) {
      state.filters = { ...getDefaultFilters(), query: state.filters.query };
    },
    toggleMobileFilters(state) {
      state.mobileFiltersOpen = !state.mobileFiltersOpen;
    },
    closeMobileFilters(state) {
      state.mobileFiltersOpen = false;
    },
    setView(state, action: PayloadAction<"grid" | "list">) {
      state.view = action.payload;
    },
    rememberQuery(state, action: PayloadAction<string>) {
      const value = action.payload.trim();
      if (!value) {
        return;
      }

      state.recentQueries = [value, ...state.recentQueries.filter((item) => item !== value)].slice(0, 4);
    },
  },
});

export const {
  clearFilters,
  closeMobileFilters,
  hydrateSearchUi,
  rememberQuery,
  setBrand,
  setPrice,
  setQuery,
  setSort,
  setSport,
  setView,
  toggleMobileFilters,
} = searchUiSlice.actions;

export const searchUiReducer = searchUiSlice.reducer;
