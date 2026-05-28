import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PRODUCTS_SERVICE } from "@/services/products";

export const useRemoveFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, productId }: { userId: string; productId: string }) =>
      PRODUCTS_SERVICE.removeFavorite(userId, productId),
    onSuccess: async (data, variables) => {
      // Invalidar todas las queries relacionadas
      await queryClient.invalidateQueries({ queryKey: ["products:favorites", variables.userId] });
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      await queryClient.invalidateQueries({ queryKey: ["products:popular"] });
      
      // Forzar refetch inmediato de favoritos
      await queryClient.refetchQueries({ 
        queryKey: ["products:favorites", variables.userId],
        type: 'active'
      });
    },
  });
};
