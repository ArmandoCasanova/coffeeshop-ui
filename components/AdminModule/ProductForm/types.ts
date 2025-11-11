import { CustomizationGroupResponse, CustomizationOptionResponse } from '@/models/Admin';

export interface CustomizationGroupWithOptions {
  group: CustomizationGroupResponse;
  options: CustomizationOptionResponse[];
}

export interface IngredientItem {
  ingredientId: string;
  ingredientName: string;
  quantity: string;
  unit: string;
}
