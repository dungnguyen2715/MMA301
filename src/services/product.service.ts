import { api } from "./api";
import { Product } from "../types/product";

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get("/products");

  return response.data;
};

export const getProduct = async (id: number): Promise<Product> => {
  const response = await api.get(`/products/${id}`);

  return response.data;
};

export const getCategories = async (): Promise<string[]> => {
  const response = await api.get("/products/categories");

  return response.data;
};
