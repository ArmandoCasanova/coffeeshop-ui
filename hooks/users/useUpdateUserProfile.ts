import { useMutation, useQueryClient } from "@tanstack/react-query";
import { USERS_SERVICE } from "@/services/users";
import { TUser, TUserUpdate } from "@/models/User";

const USER_PROFILE_QUERY_KEY = "users:profile";

export const useUpdateUserProfile = () => {
  const queryClient = useQueryClient();

  return useMutation<TUser, Error, { userId: string; data: TUserUpdate }>({
    mutationFn: ({ userId, data }) => USERS_SERVICE.updateUserProfile(userId, data),
    onSuccess: (updatedUser, { userId }) => {
      queryClient.setQueryData([USER_PROFILE_QUERY_KEY, userId], updatedUser);
      
      queryClient.invalidateQueries({
        queryKey: [USER_PROFILE_QUERY_KEY, userId],
      });
    },
  });
};