import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import { TProduct, TProductListResponse, TCategory } from "@/models/Product";

export type TGetProductsParams = {
  page?: number;
  page_size?: number;
  is_available?: boolean;
};

export const PRODUCTS_SERVICE = {
  async getProducts(params: TGetProductsParams = {}): Promise<TProductListResponse> {
    const { page = 1, page_size = 100, is_available = true } = params;
    
    const { data } = await HTTP.get<TProductListResponse>(URL_PATHS.PRODUCTS.GET_ALL, {
      params: {
        page,
        page_size,
        is_available,
      },
    });

    return data;
  },

  async getProductById(productId: string): Promise<TProduct> {
    const { data } = await HTTP.get<TProduct>(URL_PATHS.PRODUCTS.GET_BY_ID(productId));
    return data;
  },

  async searchProducts(name: string, page: number = 1, page_size: number = 10): Promise<TProductListResponse> {
    const { data } = await HTTP.get<TProductListResponse>(URL_PATHS.PRODUCTS.SEARCH, {
      params: {
        name,
        page,
        page_size,
      },
    });

    return data;
  },

  async getPopularProducts(limit: number = 10): Promise<TProduct[]> {
    const { data } = await HTTP.get<TProduct[]>(URL_PATHS.PRODUCTS.GET_POPULAR, {
      params: { limit },
    });

    return data;
  },

  async getUserFavoriteProducts(userId: string, limit: number = 10): Promise<TProduct[]> {
    const { data } = await HTTP.get<TProduct[]>(URL_PATHS.PRODUCTS.GET_USER_FAVORITES(userId), {
      params: { limit },
    });

    return data;
  },

  async getPopularCategories(limit: number = 10): Promise<TCategory[]> {
    const { data } = await HTTP.get<TCategory[]>(URL_PATHS.PRODUCTS.GET_POPULAR_CATEGORIES, {
      params: { limit },
    });

    return data;
  },

  async checkIsFavorite(userId: string, productId: string): Promise<{ is_favorite: boolean }> {
    const { data } = await HTTP.get<{ is_favorite: boolean }>(
      URL_PATHS.PRODUCTS.CHECK_IS_FAVORITE(userId, productId)
    );
    return data;
  },

  async addFavorite(userId: string, productId: string): Promise<{ message: string; added: boolean }> {
    const { data } = await HTTP.post<{ message: string; added: boolean }>(
      URL_PATHS.PRODUCTS.ADD_FAVORITE(userId, productId)
    );
    return data;
  },

  async removeFavorite(userId: string, productId: string): Promise<{ message: string; removed: boolean }> {
    const { data } = await HTTP.delete<{ message: string; removed: boolean }>(
      URL_PATHS.PRODUCTS.REMOVE_FAVORITE(userId, productId)
    );
    return data;
  },
};
