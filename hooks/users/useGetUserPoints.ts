import { useQuery } from "@tanstack/react-query";
import { USERS_SERVICE } from "@/services/users";
import { TUserPoints } from "@/models/User";

const USER_POINTS_QUERY_KEY = "users:points";

export const useGetUserPoints = (userId: string) => {
  return useQuery<TUserPoints, Error>({
    queryKey: [USER_POINTS_QUERY_KEY, userId],
    queryFn: () => USERS_SERVICE.getUserPoints(userId),
    staleTime: 1000 * 60 * 2,
    gcTime: 1000 * 60 * 5,
    enabled: !!userId,
  });
};