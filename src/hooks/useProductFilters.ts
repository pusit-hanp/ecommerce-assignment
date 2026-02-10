"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Product, FilterState } from "@/types";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export const useProductFilters = (products: Product[]) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<FilterState>({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    priceRange:
      (searchParams.get("priceRange") as FilterState["priceRange"]) || "all",
    sort: (searchParams.get("sort") as FilterState["sort"]) || "default",
  });

  const debouncedSearch = useDebounce(filters.search, 300);

  // Sync URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (filters.category) params.set("category", filters.category);
    if (filters.priceRange !== "all")
      params.set("priceRange", filters.priceRange);
    if (filters.sort !== "default") params.set("sort", filters.sort);

    router.replace(`/?${params.toString()}`, { scroll: false });
  }, [
    debouncedSearch,
    filters.category,
    filters.priceRange,
    filters.sort,
    router,
  ]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (debouncedSearch) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
      );
    }

    if (filters.category) {
      result = result.filter((p) => p.category === filters.category);
    }

    if (filters.priceRange !== "all") {
      result = result.filter((p) => {
        if (filters.priceRange === "under-100") return p.price < 100;
        if (filters.priceRange === "100-500")
          return p.price >= 100 && p.price <= 500;
        if (filters.priceRange === "over-500") return p.price > 500;
        return true;
      });
    }

    if (filters.sort !== "default") {
      result.sort((a, b) => {
        if (filters.sort === "price-asc") return a.price - b.price;
        if (filters.sort === "price-desc") return b.price - a.price;
        if (filters.sort === "name-asc") return a.title.localeCompare(b.title);
        return 0;
      });
    }

    return result;
  }, [
    products,
    debouncedSearch,
    filters.category,
    filters.priceRange,
    filters.sort,
  ]);

  const setFilter = useCallback((key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  return { filters, setFilter, filteredProducts };
};
