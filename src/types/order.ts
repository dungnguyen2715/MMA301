import { CartItem } from "./cart";

export interface Order {
  id: string;
  customerName: string;
  email: string;
  address: string;

  items: CartItem[];

  total: number;

  createdAt: string;
}
