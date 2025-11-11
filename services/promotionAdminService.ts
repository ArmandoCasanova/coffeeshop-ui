// Admin service for promotions management
import axios, { AxiosError } from 'axios';
import {
  PromotionCreateRequest,
  PromotionUpdateRequest,
  PromotionResponse,
  PromotionListResponse,
} from '@/models/Admin';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

export class PromotionAdminService {

  static async createPromotion(
    data: PromotionCreateRequest
  ): Promise<PromotionResponse> {
    try {
      const response = await axios.post<PromotionResponse>(
        `${API_URL}/promotions`,
        data
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al crear la promoción'
      );
    }
  }

  static async getAllPromotions(
    page: number = 1,
    pageSize: number = 100
  ): Promise<PromotionResponse[]> {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        page_size: pageSize.toString(),
      });

      const response = await axios.get<PromotionListResponse>(
        `${API_URL}/promotions?${params}`
      );
      return response.data.promotions;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener promociones'
      );
    }
  }

  static async searchPromotions(
    searchTerm: string,
    page: number = 1,
    pageSize: number = 100
  ): Promise<PromotionResponse[]> {
    try {
      const params = new URLSearchParams({
        search: searchTerm,
        page: page.toString(),
        page_size: pageSize.toString(),
      });

      const response = await axios.get<PromotionListResponse>(
        `${API_URL}/promotions?${params}`
      );
      return response.data.promotions;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al buscar promociones'
      );
    }
  }

  static async getPromotion(promotionId: string): Promise<PromotionResponse> {
    try {
      const response = await axios.get<PromotionResponse>(
        `${API_URL}/promotions/${promotionId}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener la promoción'
      );
    }
  }

  static async updatePromotion(
    promotionId: string,
    data: PromotionUpdateRequest
  ): Promise<PromotionResponse> {
    try {
      const response = await axios.put<PromotionResponse>(
        `${API_URL}/promotions/${promotionId}`,
        data
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al actualizar la promoción'
      );
    }
  }

  static async deletePromotion(promotionId: string): Promise<void> {
    try {
      await axios.delete(`${API_URL}/promotions/${promotionId}`);
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al eliminar la promoción'
      );
    }
  }

  static async validateCode(code: string): Promise<{ valid: boolean; promotion?: PromotionResponse; message?: string }> {
    try {
      const response = await axios.post<{ valid: boolean; promotion?: PromotionResponse; message?: string }>(
        `${API_URL}/promotions/validate`,
        { code }
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al validar la promoción'
      );
    }
  }
}
