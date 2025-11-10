import { useMutation } from '@tanstack/react-query';
import { NOTIFICATIONS_SERVICE } from '@/services/notifications';
import { queryClient } from '@/config/reactQuery';

export const useMarkRead = () => {
  return useMutation({
    mutationFn: (ids: string[]) => NOTIFICATIONS_SERVICE.markRead(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};
