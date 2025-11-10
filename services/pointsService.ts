import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";

export interface PointsConfig {
  configId: string;
  conversionPercentage: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const POINTS_SERVICE = {
  async getActiveConfig(): Promise<PointsConfig> {
    const { data } = await HTTP.get<PointsConfig>(URL_PATHS.POINTS.GET_CONFIG);
    return data;
  },

  calculatePointsEarned(amount: number, conversionPercentage: number): number {
    return Math.round((amount * conversionPercentage) / 100 * 100) / 100;
  },
};
