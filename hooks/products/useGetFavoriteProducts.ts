import { useQuery } from "@tanstack/react-query";
import { PRODUCTS_SERVICE } from "@/services/products";
import { TProduct } from "@/models/Product";

const FAVORITE_PRODUCTS_QUERY_KEY = "products:favorites";

export const useGetFavoriteProducts = (userId: string, limit: number = 10) => {
  return useQuery<TProduct[], Error>({
    queryKey: [FAVORITE_PRODUCTS_QUERY_KEY, userId, limit],
    queryFn: () => PRODUCTS_SERVICE.getUserFavoriteProducts(userId, limit),
    staleTime: 1000 * 60 * 5, // 5 minutos
    gcTime: 1000 * 60 * 10, // 10 minutos
    enabled: !!userId, // Solo ejecutar si hay userId
  });
};
