import { useQuery } from '@tanstack/react-query';
import { NOTIFICATIONS_SERVICE } from '@/services/notifications';
import { mapServerToUi, ServerNotification, UINotification } from '@/models/Notification';

const NOTIFICATIONS_QUERY_KEY = 'notifications';

export const useGetNotifications = (page = 1, pageSize = 20) => {
  return useQuery<{ notifications: UINotification[]; total: number }, Error>({
    queryKey: [NOTIFICATIONS_QUERY_KEY, page, pageSize],
    queryFn: async () => {
      const res = await NOTIFICATIONS_SERVICE.getMyNotifications(page, pageSize);
      const serverList: ServerNotification[] = res.notifications || res;
      const total: number = res.total ?? serverList.length;
      const mapped: UINotification[] = serverList.map(mapServerToUi);
      return { notifications: mapped, total };
    },
    staleTime: 1000 * 60 * 1,
    gcTime: 1000 * 60 * 5,
  });
};
