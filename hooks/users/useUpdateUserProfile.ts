import { useMutation, useQueryClient } from "@tanstack/react-query";
import { USERS_SERVICE } from "@/services/users";
import { TUser, TUserUpdate } from "@/models/User";

const USER_PROFILE_QUERY_KEY = "users:profile";

export const useUpdateUserProfile = () => {
  const queryClient = useQueryClient();

  return useMutation<TUser, Error, { userId: string; data: TUserUpdate }>({
    mutationFn: ({ userId, data }) => USERS_SERVICE.updateUserProfile(userId, data),
    onSuccess: (updatedUser, { userId }) => {
      // Actualizar la cache del perfil del usuario
      queryClient.setQueryData([USER_PROFILE_QUERY_KEY, userId], updatedUser);
      
      // Invalidar queries relacionadas para refrescar datos
      queryClient.invalidateQueries({
        queryKey: [USER_PROFILE_QUERY_KEY, userId],
      });
    },
  });
};