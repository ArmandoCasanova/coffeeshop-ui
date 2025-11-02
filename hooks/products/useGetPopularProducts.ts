import { useQuery } from "@tanstack/react-query";
import { PRODUCTS_SERVICE } from "@/services/products";
import { TProduct } from "@/models/Product";

const POPULAR_PRODUCTS_QUERY_KEY = "products:popular";

export const useGetPopularProducts = (limit: number = 10) => {
  return useQuery<TProduct[], Error>({
    queryKey: [POPULAR_PRODUCTS_QUERY_KEY, limit],
    queryFn: () => PRODUCTS_SERVICE.getPopularProducts(limit),
    staleTime: 1000 * 60 * 5, // 5 minutos
    gcTime: 1000 * 60 * 10, // 10 minutos
  });
};
