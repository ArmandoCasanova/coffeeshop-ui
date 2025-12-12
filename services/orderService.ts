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
      logger.setContext(LogContext.ORDERS);
      const { data } = await HTTP.post<OrderResponse>(
        URL_PATHS.ORDERS.CREATE,
        orderData
      );
      logOrders.logOrder(
        "Order created",
        data.id,
        data.status || "pending",
        data.userId,
        {
          totalPrice: data.totalPrice,
          itemsCount: data.items?.length || 0,
          paymentType: data.paymentType,
        }
      );
      return data;
    } catch (error) {
      logger.error("Failed to create order", error as Error, {
        totalPrice: orderData.totalPrice,
        itemsCount: orderData.items?.length || 0,
      });
      throw error;
    }
  },

  async getMyOrders(page: number = 1, pageSize: number = 10): Promise<OrderListResponse> {
    try {
      logger.setContext(LogContext.ORDERS);
      const { data } = await HTTP.get<OrderListResponse>(
        URL_PATHS.ORDERS.GET_MY_ORDERS,
        {
          params: { page, pageSize },
        }
      );
      logger.debug("User orders retrieved", {
        page,
        pageSize,
        ordersCount: data.orders?.length || 0,
        total: data.totalCount,
      });
      return data;
    } catch (error) {
      logOrders.error("Failed to retrieve user orders", error as Error, { page });
      throw error;
    }
  },

  async getOrderById(orderId: string): Promise<OrderResponse> {
    try {
      logger.setContext(LogContext.ORDERS);
      const { data } = await HTTP.get<OrderResponse>(
        URL_PATHS.ORDERS.GET_BY_ID(orderId)
      );
      logger.debug("Order retrieved", {
        orderId,
        status: data.status,
        totalPrice: data.totalPrice,
      });
      return data;
    } catch (error) {
      logOrders.error("Failed to retrieve order", error as Error, { orderId });
      throw error;
    }
  },

  async updateOrderStatus(orderId: string, status: string): Promise<OrderResponse> {
    try {
      logger.setContext(LogContext.ORDERS);
      const { data } = await HTTP.patch<OrderResponse>(
        URL_PATHS.ORDERS.UPDATE_STATUS(orderId),
        { status }
      );
      logOrders.logOrder("Order status updated", orderId, status, data.userId);
      return data;
    } catch (error) {
      logOrders.error("Failed to update order status", error as Error, {
        orderId,
        newStatus: status,
      });
      throw error;
    }
  },

  async updateOrderPaymentType(orderId: string, paymentType: string): Promise<OrderResponse> {
    try {
      logger.setContext(LogContext.ORDERS);
      const { data } = await HTTP.patch<OrderResponse>(
        URL_PATHS.ORDERS.UPDATE_PAYMENT_TYPE(orderId),
        { paymentType }
      );
      logger.info("Order payment type updated", {
        orderId,
        paymentType,
      });
      return data;
    } catch (error) {
      logOrders.error("Failed to update order payment type", error as Error, {
        orderId,
        paymentType,
      });
      throw error;
    }
  },

  async confirmPayment(orderId: string): Promise<any> {
    try {
      logger.setContext(LogContext.ORDERS);
      const { data } = await HTTP.post<any>(
        URL_PATHS.ORDERS.CONFIRM_PAYMENT(orderId)
      );
      logOrders.logOrder("Payment confirmed", orderId, data.status || "paid");
      return data;
    } catch (error) {
      logOrders.error("Failed to confirm payment", error as Error, { orderId });
      throw error;
    }
  },
};

