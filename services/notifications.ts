import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";

export const NOTIFICATIONS_SERVICE = {
  async getMyNotifications(page = 1, page_size = 20) {
    const { data } = await HTTP.get(URL_PATHS.NOTIFICATIONS.GET_MY, {
      params: { page, page_size },
    });
    return data;
  },

  async markRead(ids: string[]) {
    const { data } = await HTTP.post(URL_PATHS.NOTIFICATIONS.MARK_READ, { ids });
    return data;
  },

  async markAllRead() {
    const { data } = await HTTP.post(URL_PATHS.NOTIFICATIONS.MARK_ALL_READ);
    return data;
  },

  async deleteNotification(id: string) {
    const { data } = await HTTP.delete(URL_PATHS.NOTIFICATIONS.DELETE(id));
    return data;
  },
};
