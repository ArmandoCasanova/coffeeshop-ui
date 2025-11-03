import { useQuery } from "@tanstack/react-query";
import { ORDER_SERVICE } from "@/services/orderService";
import { OrderListResponse } from "@/models/Order";

const MY_ORDERS_QUERY_KEY = "my-orders";

export const useGetMyOrders = (page: number = 1, pageSize: number = 10) => {
  return useQuery<OrderListResponse, Error>({
    queryKey: [MY_ORDERS_QUERY_KEY, page, pageSize],
    queryFn: () => ORDER_SERVICE.getMyOrders(page, pageSize),
    staleTime: 1000 * 60 * 5, 
    gcTime: 1000 * 60 * 5, 
  });
};
