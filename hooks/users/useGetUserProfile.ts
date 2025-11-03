import { useQuery } from "@tanstack/react-query";
import { USERS_SERVICE } from "@/services/users";
import { TUser } from "@/models/User";

const USER_PROFILE_QUERY_KEY = "users:profile";

export const useGetUserProfile = (userId: string) => {
  return useQuery<TUser, Error>({
    queryKey: [USER_PROFILE_QUERY_KEY, userId],
    queryFn: () => USERS_SERVICE.getUserProfile(userId),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    enabled: !!userId,
  });
};