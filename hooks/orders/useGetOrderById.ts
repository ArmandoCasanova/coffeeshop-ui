import { useQuery } from "@tanstack/react-query";
import { ORDER_SERVICE } from "@/services/orderService";
import { OrderResponse } from "@/models/Order";

const ORDER_BY_ID_QUERY_KEY = "order-by-id";

export const useGetOrderById = (orderId: string) => {
  return useQuery<OrderResponse, Error>({
    queryKey: [ORDER_BY_ID_QUERY_KEY, orderId],
    queryFn: () => ORDER_SERVICE.getOrderById(orderId),
    enabled: !!orderId,
    staleTime: 1000 * 60 * 5, 
    gcTime: 1000 * 60 * 10, 
  });
};
