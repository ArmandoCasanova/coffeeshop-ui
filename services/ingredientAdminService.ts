// Admin service for ingredients management
import axios, { AxiosError } from 'axios';
import { useQuery } from '@tanstack/react-query';
import {
  IngredientCreateRequest,
  IngredientUpdateRequest,
  IngredientResponse,
  IngredientListResponse,
  IngredientStockUpdate,
} from '@/models/Admin';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

export class IngredientAdminService {
  static async createIngredient(
    data: IngredientCreateRequest
  ): Promise<IngredientResponse> {
    try {
      const response = await axios.post<IngredientResponse>(
        `${API_URL}/ingredients`,
        data
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al crear el ingrediente'
      );
    }
  }

  static async getAllIngredients(
    page: number = 1,
    pageSize: number = 10
  ): Promise<IngredientListResponse> {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        page_size: pageSize.toString(),
      });

      const response = await axios.get<IngredientListResponse>(
        `${API_URL}/ingredients?${params}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener ingredientes'
      );
    }
  }

  static async searchIngredients(
    name: string,
    page: number = 1,
    pageSize: number = 10
  ): Promise<IngredientListResponse> {
    try {
      const params = new URLSearchParams({
        name,
        page: page.toString(),
        page_size: pageSize.toString(),
      });

      const response = await axios.get<IngredientListResponse>(
        `${API_URL}/ingredients/search?${params}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al buscar ingredientes'
      );
    }
  }

  static async getIngredient(ingredientId: string): Promise<IngredientResponse> {
    try {
      const response = await axios.get<IngredientResponse>(
        `${API_URL}/ingredients/${ingredientId}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener el ingrediente'
      );
    }
  }

  static async updateIngredient(
    ingredientId: string,
    data: IngredientUpdateRequest
  ): Promise<IngredientResponse> {
    try {
      const response = await axios.put<IngredientResponse>(
        `${API_URL}/ingredients/${ingredientId}`,
        data
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al actualizar el ingrediente'
      );
    }
  }

  static async updateStock(
    ingredientId: string,
    data: IngredientStockUpdate
  ): Promise<IngredientResponse> {
    try {
      const response = await axios.patch<IngredientResponse>(
        `${API_URL}/ingredients/${ingredientId}/stock`,
        data
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al actualizar el stock'
      );
    }
  }

  static async deleteIngredient(ingredientId: string): Promise<void> {
    try {
      await axios.delete(`${API_URL}/ingredients/${ingredientId}`);
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al eliminar el ingrediente'
      );
    }
  }

  static async getLowStockIngredients(): Promise<IngredientResponse[]> {
    try {
      const response = await axios.get<IngredientResponse[]>(
        `${API_URL}/ingredients/low-stock`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener ingredientes con bajo stock'
      );
    }
  }
}

export const useGetAllIngredients = () => {
  return useQuery({
    queryKey: ['admin-ingredients-all'],
    queryFn: () => IngredientAdminService.getAllIngredients(1, 100),
  });
};
