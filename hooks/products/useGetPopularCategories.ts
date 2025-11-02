import { useQuery } from '@tanstack/react-query';
import { PRODUCTS_SERVICE } from '@/services/products';

export const useGetPopularCategories = (limit: number = 10) => {
  return useQuery({
    queryKey: ['popular-categories', limit],
    queryFn: () => PRODUCTS_SERVICE.getPopularCategories(limit),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10, 
  });
};
