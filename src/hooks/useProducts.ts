import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://fakestoreapiserver.reactbd.org/api";

export interface Product {
  _id: string | number;
  id: number | string;
  title: string;
  price: number;
  oldPrice: number | null;
  description: string;
  image: string;
  category: string;
  rating: number;
}

export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await axios.get(`${API_BASE_URL}/products`);
  return data.data || data;
};

export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
};

export const useProduct = (id: string | number) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const all = await fetchProducts();
      return all.find((p: any) => (p._id || p.id).toString() === id.toString()) || null;
    },
    enabled: !!id,
  });
};
