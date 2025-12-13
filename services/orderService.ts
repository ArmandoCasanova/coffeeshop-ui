import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import { logOrders, logger } from "@/utils/logger";
import {
  CreateOrderRequest,
  OrderResponse,
  OrderListResponse,
} from "@/models/Order";

export const ORDER_SERVICE = {
  async createOrder(orderData: CreateOrderRequest): Promise<OrderResponse> {
    try {
      const { data } = await HTTP.post<OrderResponse>(
        URL_PATHS.ORDERS.CREATE,
        orderData
      );
      logOrders.info("Order created");
      return data;
    } catch (error) {
      logOrders.error("Failed to create order", error as Error);
      throw error;
    }
  },

  async getMyOrders(page: number = 1, pageSize: number = 10): Promise<OrderListResponse> {
    try {
      const { data } = await HTTP.get<OrderListResponse>(
        URL_PATHS.ORDERS.GET_MY_ORDERS,
        {
          params: { page, pageSize },
        }
      );
      return data;
    } catch (error) {
      logOrders.error("Failed to retrieve user orders", error as Error);
      throw error;
    }
  },

  async getOrderById(orderId: string): Promise<OrderResponse> {
    try {
      const { data } = await HTTP.get<OrderResponse>(
        URL_PATHS.ORDERS.GET_BY_ID(orderId)
      );
      return data;
    } catch (error) {
      logOrders.error("Failed to retrieve order", error as Error);
      throw error;
    }
  },

  async updateOrderStatus(orderId: string, status: string): Promise<OrderResponse> {
    try {
      const { data } = await HTTP.patch<OrderResponse>(
        URL_PATHS.ORDERS.UPDATE_STATUS(orderId),
        { status }
      );
      logOrders.info("Order status updated");
      return data;
    } catch (error) {
      logOrders.error("Failed to update order status", error as Error);
      throw error;
    }
  },

  async updateOrderPaymentType(orderId: string, paymentType: string): Promise<OrderResponse> {
    try {
      const { data } = await HTTP.patch<OrderResponse>(
        URL_PATHS.ORDERS.UPDATE_PAYMENT_TYPE(orderId),
        { paymentType }
      );
      logOrders.info("Order payment type updated");
      return data;
    } catch (error) {
      logOrders.error("Failed to update order payment type", error as Error);
      throw error;
    }
  },

  async confirmPayment(orderId: string): Promise<any> {
    try {
      const { data } = await HTTP.post<any>(
        URL_PATHS.ORDERS.CONFIRM_PAYMENT(orderId)
      );
      logOrders.info("Payment confirmed");
      return data;
    } catch (error) {
      logOrders.error("Failed to confirm payment", error as Error);
      throw error;
    }
  },
};

