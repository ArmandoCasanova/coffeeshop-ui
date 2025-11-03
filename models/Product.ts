export type TProduct = {
  product_id: string;
  name: string;
  base_price: number;
  image_url: string;
  is_available: boolean;
  category_info_json: TCategoryInfo;
  customization_details_json: TCustomizationDetails;
  created_at: string;
  updated_at: string;
};

export type TCategoryInfo = {
  category_id?: string;
  category_name?: string;
};

export type TCustomizationDetails = {
  sizes?: TProductSize[];
  customization_groups?: string[];
  [key: string]: any;
};

export type TProductSize = {
  size_name: string;
  size_price: number;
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
