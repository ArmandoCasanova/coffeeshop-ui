import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PRODUCTS_SERVICE } from "@/services/products";

export const useAddFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, productId }: { userId: string; productId: string }) =>
      PRODUCTS_SERVICE.addFavorite(userId, productId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["products:favorites", variables.userId] });
    },
  });
};
