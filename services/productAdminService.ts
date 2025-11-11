// Admin service for products management
import axios, { AxiosError } from 'axios';
import { TProduct, TProductListResponse } from '@/models/Product';
import {
  ProductCreateRequest,
  ProductUpdateRequest,
} from '@/models/Admin';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

export class ProductAdminService {
  static async createProduct(data: ProductCreateRequest): Promise<TProduct> {
    try {
      const response = await axios.post<TProduct>(`${API_URL}/products`, data);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al crear el producto'
      );
    }
  }

  static async getAllProducts(
    page: number = 1,
    pageSize: number = 10,
    isAvailable?: boolean
  ): Promise<TProductListResponse> {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        page_size: pageSize.toString(),
      });

      if (isAvailable !== undefined) {
        params.append('is_available', isAvailable.toString());
      }

      const response = await axios.get<TProductListResponse>(
        `${API_URL}/products?${params}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener productos'
      );
    }
  }

  static async searchProducts(
    name: string,
    page: number = 1,
    pageSize: number = 10
  ): Promise<TProductListResponse> {
    try {
      const params = new URLSearchParams({
        name,
        page: page.toString(),
        page_size: pageSize.toString(),
      });

      const response = await axios.get<TProductListResponse>(
        `${API_URL}/products/search?${params}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al buscar productos'
      );
    }
  }


  static async getProduct(productId: string): Promise<TProduct> {
    try {
      const response = await axios.get<TProduct>(
        `${API_URL}/products/${productId}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener el producto'
      );
    }
  }

  static async updateProduct(
    productId: string,
    data: ProductUpdateRequest
  ): Promise<TProduct> {
    try {
      const response = await axios.put<TProduct>(
        `${API_URL}/products/${productId}`,
        data
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al actualizar el producto'
      );
    }
  }

  static async deleteProduct(productId: string): Promise<void> {
    try {
      await axios.delete(`${API_URL}/products/${productId}`);
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al eliminar el producto'
      );
    }
  }
}
