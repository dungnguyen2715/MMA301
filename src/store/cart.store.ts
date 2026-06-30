import { create } from "zustand";

import { Product } from "../types/product";
import { CartItem } from "../types/cart";

interface CartState {
  items: CartItem[];

  addToCart: (product: Product) => void;

  increase: (productId: number) => void;

  decrease: (productId: number) => void;

  remove: (productId: number) => void;

  total: () => number;

  clearCart: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addToCart: (product) => {
    const items = get().items;

    const index = items.findIndex((i) => i.product.id === product.id);

    if (index !== -1) {
      const newItems = [...items];

      newItems[index].quantity += 1;

      set({
        items: newItems,
      });

      return;
    }

    set({
      items: [
        ...items,
        {
          product,
          quantity: 1,
        },
      ],
    });
  },

  increase: (productId) => {
    set({
      items: get().items.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    });
  },

  decrease: (productId) => {
    set({
      items: get()
        .items.map((item) =>
          item.product.id === productId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    });
  },

  remove: (productId) => {
    set({
      items: get().items.filter((item) => item.product.id !== productId),
    });
  },

  total: () => {
    return get().items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
  },

  clearCart: () => {
  set({
    items: [],
  });
},
}));
