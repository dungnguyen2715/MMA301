import { create } from "zustand";
import { storage } from "../utils/storage";
import { Order } from "../types/order";

interface OrderState {
  orders: Order[];

  addOrder: (order: Order) => Promise<void>;

  restoreOrders: () => Promise<void>;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],

  addOrder: async (order) => {
    const orders = [order, ...get().orders];

    set({
      orders,
    });

    await storage.set("ORDERS", orders);
  },

  restoreOrders: async () => {
    const orders = await storage.get("ORDERS");

    if (orders) {
      set({
        orders,
      });
    }
  },
}));
