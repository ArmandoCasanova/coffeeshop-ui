export type TProduct = {
  product_id: string;
  name: string;
  description?: string;
  base_price: number;
  image_url: string;
  is_available: boolean;
  category_info_json: TCategoryInfo;
  customization_details_json: TCustomizationDetails;
  ingredients_json?: TIngredientsJson;
  created_at: string;
  updated_at: string;
};

export type TIngredientsJson = {
  ingredients: {
    ingredientId: string;
    quantity: number;
    unit: string;
  }[];
};

export type TCategoryInfo = {
  category_id?: string;
  category_name?: string;
  categories?: {
    category_id: string;
    category_name: string;
  }[];
};

export type TCustomizationDetails = {
  [key: string]: TCustomizationGroup | undefined;
};

export type TCustomizationGroup = {
  group_id: string;
  system_name: string;
  display_name: string;
  options: TCustomizationOption[];
};

export type TCustomizationOption = {
  option_id: string;
  name: string;
  extra_cost: number;
  details?: string;
};

export type TProductListResponse = {
  products: TProduct[];
  total: number;
  page: number;
  page_size: number;
};

export type TCategory = {
  category_id: string;
  name: string;
  description: string;
  image_url: string | null;
  total_sales: number;
};

export type TCustomizedProduct = {
  product_id: string;
  product_name: string;
  product_image: string;
  quantity: number;
  base_price: number;
  price_at_purchase: number; 
  details?: string | null; 
  customizations: TOrderItemCustomization[];
};

export type TOrderItemCustomization = {
  option_id: string; 
  option_name: string; 
  group_name: string; 
  extra_cost_at_purchase: number; 
};
