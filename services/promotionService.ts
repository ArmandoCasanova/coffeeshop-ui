import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import {
  Promotion,
  PromotionValidationResponse,
} from "@/models/Promotion";

export const PROMOTION_SERVICE = {
  async getAllPromotions(page: number = 1, pageSize: number = 10): Promise<{ promotions: Promotion[]; total: number }> {
    const { data } = await HTTP.get(URL_PATHS.PROMOTIONS.GET_ALL, {
      params: { page, page_size: pageSize },
    });
    return data;
  },

  async getPromotionById(promotionId: string): Promise<Promotion> {
    const { data } = await HTTP.get(URL_PATHS.PROMOTIONS.GET_BY_ID(promotionId));
    return data;
  },

  async validatePromotionCode(code: string): Promise<PromotionValidationResponse> {
    try {
      const { data } = await HTTP.post<PromotionValidationResponse>(
        URL_PATHS.PROMOTIONS.VALIDATE,
        { code }
      );
      return data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return {
          valid: false,
          message: "Código de promoción no válido",
        };
      }
      throw error;
    }
  },
};
