// Admin types for Products

export interface ProductIngredient {
  ingredient_id: string;
  quantity_required: number;
}

export interface ProductCreateRequest {
  name: string;
  description?: string;
  base_price: number;
  image_url: string;
  is_available: boolean;
  category_ids: string[]; 
  customization_group_ids: string[]; 
  ingredients: ProductIngredient[]; 
}

export interface ProductUpdateRequest {
  name?: string;
  description?: string;
  base_price?: number;
  image_url?: string;
  is_available?: boolean;
  category_ids?: string[];
  customization_group_ids?: string[];
  ingredients?: ProductIngredient[];
}

export interface CategoryCreateRequest {
  name: string;
  description: string;
  image_url?: string;
}

export interface CategoryUpdateRequest {
  name?: string;
  description?: string;
  image_url?: string;
}

export interface CategoryResponse {
  category_id: string;
  name: string;
  description: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface CategoryListResponse {
  categories: CategoryResponse[];
  total: number;
  page: number;
  page_size: number;
}

export interface IngredientCreateRequest {
  name: string;
  unit_of_measure: string;
  stock_current_level: number;
  stock_optimal_level: number;
}

export interface IngredientUpdateRequest {
  name?: string;
  unit_of_measure?: string;
  stock_current_level?: number;
  stock_optimal_level?: number;
}

export interface IngredientResponse {
  ingredient_id: string;
  name: string;
  unit_of_measure: string;
  stock_current_level: number;
  stock_optimal_level: number;
  created_at: string;
  updated_at: string;
}

export interface IngredientListResponse {
  ingredients: IngredientResponse[];
  total: number;
  page: number;
  page_size: number;
}

export interface IngredientStockUpdate {
  stock_current_level: number;
}

export enum DiscountType {
  FIXED_AMOUNT = 'fixed_amount',
  PERCENTAGE = 'percentage',
}

export interface PromotionCreateRequest {
  code: string;
  discount_type: DiscountType;
  discount_value: number;
  start_date: string; 
  end_date: string; 
}

export interface PromotionUpdateRequest {
  code?: string;
  discount_type?: DiscountType;
  discount_value?: number;
  start_date?: string;
  end_date?: string;
}

export interface PromotionResponse {
  promotion_id: string;
  code: string;
  discount_type: string;
  discount_value: number;
  start_date: string;
  end_date: string;
  created_at: string;
  updated_at: string;
}

export interface PromotionListResponse {
  promotions: PromotionResponse[];
  total: number;
  page: number;
  page_size: number;
}

// Customization Groups and Options
export interface CustomizationGroupCreateRequest {
  system_name: string;
  display_name: string;
}

export interface CustomizationOptionCreateRequest {
  group_id: string;
  name: string;
  extra_cost: number;
  is_size_option: boolean;
  details?: string;
  consumed_ingredient_id?: string;
  quantity_consumed?: number;
}

export interface CustomizationGroupResponse {
  group_id: string;
  system_name: string;
  display_name: string;
  created_at: string;
  updated_at: string;
}

export interface CustomizationOptionResponse {
  option_id: string;
  group_id: string;
  name: string;
  extra_cost: number;
  is_size_option: boolean;
  details?: string;
  consumed_ingredient_id?: string;
  quantity_consumed: number;
  created_at: string;
  updated_at: string;
}
