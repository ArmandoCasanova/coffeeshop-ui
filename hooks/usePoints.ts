import { useQuery } from '@tanstack/react-query';
import { POINTS_SERVICE, PointsConfig } from '@/services/pointsService';

export const usePointsConfig = () => {
  return useQuery<PointsConfig>({
    queryKey: ['points-config'],
    queryFn: () => POINTS_SERVICE.getActiveConfig(),
    staleTime: 5 * 60 * 1000,
  });
};
