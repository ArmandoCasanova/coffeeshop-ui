import { useQuery } from "@tanstack/react-query";
import { USERS_SERVICE } from "@/services/users";
import { TUser } from "@/models/User";
import { useAuth } from "@/context";

const USER_PROFILE_QUERY_KEY = "users:profile";

export const useGetUserProfile = (userId: string) => {
  const { isAuthenticated, logout } = useAuth();
  
  return useQuery<TUser, Error>({
    queryKey: [USER_PROFILE_QUERY_KEY, userId],
    queryFn: () => USERS_SERVICE.getUserProfile(userId),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    enabled: !!userId && isAuthenticated,
    retry: (failureCount, error: any) => {
      // Si es error 403/401, no reintentar y hacer logout
      if (error?.response?.status === 403 || error?.response?.status === 401) {
        logout();
        return false;
      }
      // Para otros errores, reintentar hasta 2 veces
      return failureCount < 2;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};