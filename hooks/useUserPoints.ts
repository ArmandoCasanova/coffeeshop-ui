import { useQuery } from '@tanstack/react-query';
import { USERS_SERVICE } from '@/services/users';
import { useAuth } from '@/context/AuthProvider';
import { useEffect } from 'react';

export const useUserPoints = () => {
  const { user, updateUser } = useAuth();
  
  const { data, refetch } = useQuery({
    queryKey: ['user-points', user?.userId],
    queryFn: () => user?.userId ? USERS_SERVICE.getUserPoints(user.userId) : Promise.resolve({ userId: '', points: 0 }),
    enabled: !!user?.userId,
    staleTime: 0,
    gcTime: 0,
  });

  useEffect(() => {
    if (data && user && data.points !== user.points) {
      updateUser({ points: data.points });
    }
  }, [data, user, updateUser]);

  return {
    points: data?.points ?? user?.points ?? 0,
    refetch,
  };
};
