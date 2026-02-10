export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export type SortOption = "default" | "price-asc" | "price-desc" | "name-asc";

export interface FilterState {
  search: string;
  category: string;
  priceRange: "all" | "under-100" | "100-500" | "over-500";
  sort: SortOption;
}
