import { create } from "zustand";

import { getProducts, getCategories } from "../services/product.service";

import { Product } from "../types/product";

interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  categories: string[];
  selectedCategory: string;
  loading: boolean;
  error: string | null;

  fetchProducts: () => Promise<void>;

  search: (text: string) => void;

  filterCategory: (category: string) => void;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  filteredProducts: [],
  categories: [],
  selectedCategory: "All",
  loading: false,
  error: null,

  fetchProducts: async () => {
    try {
      set({
        loading: true,
        error: null,
      });

      const products = await getProducts();

      const categories = await getCategories();

      set({
        products,
        filteredProducts: products,
        categories,
        loading: false,
      });
    } catch {
      set({
        loading: false,
        error: "Cannot load products",
      });
    }
  },

  search: (text) => {
    const { products } = get();

    const result = products.filter((item) =>
      item.title.toLowerCase().includes(text.toLowerCase()),
    );

    set({
      filteredProducts: result,
    });
  },

  filterCategory: (category) => {
    const { products } = get();

    if (category === "All") {
      set({
        filteredProducts: products,
        selectedCategory: category,
      });

      return;
    }

    const result = products.filter((item) => item.category === category);

    set({
      filteredProducts: result,
      selectedCategory: category,
    });
  },
}));
