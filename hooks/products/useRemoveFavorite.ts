import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PRODUCTS_SERVICE } from "@/services/products";

export const useRemoveFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, productId }: { userId: string; productId: string }) =>
      PRODUCTS_SERVICE.removeFavorite(userId, productId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["products:favorites", variables.userId] });
    },
  });
};
