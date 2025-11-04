import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import {
  CreateOrderRequest,
  OrderResponse,
  OrderListResponse,
} from "@/models/Order";

export const ORDER_SERVICE = {
  async createOrder(orderData: CreateOrderRequest): Promise<OrderResponse> {
    const { data } = await HTTP.post<OrderResponse>(
      URL_PATHS.ORDERS.CREATE,
      orderData
    );
    return data;
  },

  async getMyOrders(page: number = 1, pageSize: number = 10): Promise<OrderListResponse> {
    const { data } = await HTTP.get<OrderListResponse>(
      URL_PATHS.ORDERS.GET_MY_ORDERS,
      {
        params: { page, pageSize },
      }
    );
    return data;
  },

  async getOrderById(orderId: string): Promise<OrderResponse> {
    const { data } = await HTTP.get<OrderResponse>(
      URL_PATHS.ORDERS.GET_BY_ID(orderId)
    );
    return data;
  },

  async updateOrderStatus(orderId: string, status: string): Promise<OrderResponse> {
    const { data } = await HTTP.patch<OrderResponse>(
      URL_PATHS.ORDERS.UPDATE_STATUS(orderId),
      { status }
    );
    return data;
  },

  async updateOrderPaymentType(orderId: string, paymentType: string): Promise<OrderResponse> {
    const { data } = await HTTP.patch<OrderResponse>(
      URL_PATHS.ORDERS.UPDATE_PAYMENT_TYPE(orderId),
      { paymentType }
    );
    return data;
  },

  async confirmPayment(orderId: string): Promise<any> {
    const { data } = await HTTP.post<any>(
      URL_PATHS.ORDERS.CONFIRM_PAYMENT(orderId)
    );
    return data;
  },
};
