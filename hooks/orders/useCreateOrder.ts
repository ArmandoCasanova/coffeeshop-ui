import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ORDER_SERVICE } from "@/services/orderService";
import { CreateOrderRequest, OrderResponse } from "@/models/Order";

const MY_ORDERS_QUERY_KEY = "my-orders";

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation<OrderResponse, Error, CreateOrderRequest>({
    mutationFn: (orderData: CreateOrderRequest) =>
      ORDER_SERVICE.createOrder(orderData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [MY_ORDERS_QUERY_KEY] });
    },
  });
};
