// Admin service for categories management
import axios, { AxiosError } from 'axios';
import {
  CategoryCreateRequest,
  CategoryUpdateRequest,
  CategoryResponse,
  CategoryListResponse,
} from '@/models/Admin';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

export class CategoryAdminService {
  /**
   * Create a new category
   */
  static async createCategory(
    data: CategoryCreateRequest
  ): Promise<CategoryResponse> {
    try {
      const response = await axios.post<CategoryResponse>(
        `${API_URL}/categories`,
        data
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al crear la categoría'
      );
    }
  }

  /**
   * Get all categories with pagination
   */
  static async getAllCategories(
    page: number = 1,
    pageSize: number = 10
  ): Promise<CategoryListResponse> {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        page_size: pageSize.toString(),
      });

      const response = await axios.get<CategoryListResponse>(
        `${API_URL}/categories?${params}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener categorías'
      );
    }
  }

  /**
   * Search categories by name
   */
  static async searchCategories(
    name: string,
    page: number = 1,
    pageSize: number = 10
  ): Promise<CategoryListResponse> {
    try {
      const params = new URLSearchParams({
        name,
        page: page.toString(),
        page_size: pageSize.toString(),
      });

      const response = await axios.get<CategoryListResponse>(
        `${API_URL}/categories/search?${params}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al buscar categorías'
      );
    }
  }

  /**
   * Get a single category by ID
   */
  static async getCategory(categoryId: string): Promise<CategoryResponse> {
    try {
      const response = await axios.get<CategoryResponse>(
        `${API_URL}/categories/${categoryId}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener la categoría'
      );
    }
  }

  /**
   * Update a category
   */
  static async updateCategory(
    categoryId: string,
    data: CategoryUpdateRequest
  ): Promise<CategoryResponse> {
    try {
      const response = await axios.put<CategoryResponse>(
        `${API_URL}/categories/${categoryId}`,
        data
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al actualizar la categoría'
      );
    }
  }

  static async deleteCategory(categoryId: string): Promise<void> {
    try {
      await axios.delete(`${API_URL}/categories/${categoryId}`);
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al eliminar la categoría'
      );
    }
  }
}
