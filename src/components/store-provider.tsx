"use client";

import { useState, type ReactNode } from "react";
import { Provider } from "react-redux";

import { makeStore, type AppStore } from "@/store";
import type { SearchFilters } from "@/types/catalog";

export function StoreProvider({
  children,
  preloadedFilters,
}: {
  children: ReactNode;
  preloadedFilters: SearchFilters;
}) {
  const [store] = useState<AppStore>(() => makeStore(preloadedFilters));

  return <Provider store={store}>{children}</Provider>;
}
