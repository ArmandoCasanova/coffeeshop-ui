import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import { TUser, TUserUpdate, TUserPoints, TChangePassword } from "@/models/User";

export const USERS_SERVICE = {
  async getUserProfile(userId: string): Promise<TUser> {
    const { data } = await HTTP.get<TUser>(URL_PATHS.USERS.GET_PROFILE(userId));
    return data;
  },

  async updateUserProfile(userId: string, userData: TUserUpdate): Promise<TUser> {
    const { data } = await HTTP.put<TUser>(
      URL_PATHS.USERS.UPDATE_PROFILE(userId),
      userData
    );
    return data;
  },

  async getUserPoints(userId: string): Promise<TUserPoints> {
    const { data } = await HTTP.get<TUserPoints>(URL_PATHS.USERS.GET_POINTS(userId));
    return data;
  },

  async changeUserPassword(
    userId: string,
    passwordData: TChangePassword
  ): Promise<{ message: string }> {
    const { data } = await HTTP.post<{ message: string }>(
      URL_PATHS.USERS.CHANGE_PASSWORD(userId),
      passwordData
    );
    return data;
  },
};
