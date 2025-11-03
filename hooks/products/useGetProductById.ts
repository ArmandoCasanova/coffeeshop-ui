import { useQuery } from "@tanstack/react-query";
import { PRODUCTS_SERVICE } from "@/services/products";
import { TProduct } from "@/models/Product";

const PRODUCT_BY_ID_QUERY_KEY = "product-by-id";

export const useGetProductById = (productId: string) => {
  return useQuery<TProduct, Error>({
    queryKey: [PRODUCT_BY_ID_QUERY_KEY, productId],
    queryFn: () => PRODUCTS_SERVICE.getProductById(productId),
    enabled: !!productId,
    staleTime: 1000 * 60 * 5, 
    gcTime: 1000 * 60 * 10, 
  });
};
