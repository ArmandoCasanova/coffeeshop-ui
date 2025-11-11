// Service for customization groups and options management
import axios, { AxiosError } from 'axios';
import {
  CustomizationGroupResponse,
  CustomizationOptionResponse,
  CustomizationGroupCreateRequest,
  CustomizationOptionCreateRequest,
} from '@/models/Admin';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

export class CustomizationAdminService {


  static async getAllGroups(): Promise<CustomizationGroupResponse[]> {
    try {
      const response = await axios.get<CustomizationGroupResponse[]>(
        `${API_URL}/customization-groups/`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener grupos de personalización'
      );
    }
  }

  static async createGroup(
    data: CustomizationGroupCreateRequest
  ): Promise<CustomizationGroupResponse> {
    try {
      const params = new URLSearchParams({
        system_name: data.system_name,
        display_name: data.display_name,
      });

      const response = await axios.post<CustomizationGroupResponse>(
        `${API_URL}/customization-groups/?${params}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al crear grupo de personalización'
      );
    }
  }

  static async getGroup(groupId: string): Promise<CustomizationGroupResponse> {
    try {
      const response = await axios.get<CustomizationGroupResponse>(
        `${API_URL}/customization-groups/${groupId}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener grupo de personalización'
      );
    }
  }

  static async getGroupOptions(groupId: string): Promise<CustomizationOptionResponse[]> {
    try {
      const response = await axios.get<CustomizationOptionResponse[]>(
        `${API_URL}/customization-groups/${groupId}/options`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al obtener opciones'
      );
    }
  }

  static async createOption(
    groupId: string,
    data: CustomizationOptionCreateRequest
  ): Promise<CustomizationOptionResponse> {
    try {
      const params = new URLSearchParams({
        name: data.name,
        extra_cost: data.extra_cost.toString(),
        is_size_option: data.is_size_option.toString(),
        details: data.details || '',
        quantity_consumed: (data.quantity_consumed || 0).toString(),
      });

      if (data.consumed_ingredient_id) {
        params.append('consumed_ingredient_id', data.consumed_ingredient_id);
      }

      const response = await axios.post<CustomizationOptionResponse>(
        `${API_URL}/customization-groups/${groupId}/options?${params}`
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ detail: string }>;
      throw new Error(
        axiosError.response?.data?.detail || 'Error al crear opción de personalización'
      );
    }
  }
}
