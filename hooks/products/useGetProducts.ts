import { useQuery } from "@tanstack/react-query";
import { PRODUCTS_SERVICE, TGetProductsParams } from "@/services/products";
import { TProductListResponse } from "@/models/Product";

const PRODUCTS_QUERY_KEY = "products";

export const useGetProducts = (params: TGetProductsParams = {}) => {
  return useQuery<TProductListResponse, Error>({
    queryKey: [PRODUCTS_QUERY_KEY, params],
    queryFn: () => PRODUCTS_SERVICE.getProducts(params),
    staleTime: 1000 * 60 * 5, // 5 minutos - los datos se consideran frescos durante este tiempo
    gcTime: 1000 * 60 * 10, // 10 minutos - tiempo antes de que el garbage collector elimine los datos del caché
  });
};
