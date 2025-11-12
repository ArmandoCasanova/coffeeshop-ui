import { TCustomizedProduct } from "@/models/Product";
import { DiscountType } from "@/models/Promotion";

export enum PaymentType {
  CASH = "cash",
  CARD = "card",
  POINTS = "points",
}

export interface OrderItemCustomization {
  optionId: string;
  optionName: string;
  groupName: string;
  extraCostAtPurchase: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  basePrice: number;
  priceAtPurchase: number;
  details?: string | null;
  customizations: OrderItemCustomization[];
}

export interface PromotionInfo {
  promotionId: string;
  code: string;
  discountType: DiscountType;
  discountValue: number;
}

export interface CreateOrderRequest {
  paymentType: PaymentType;
  items: OrderItem[];
  promotion?: PromotionInfo;
  pointsUsed?: number;
}

export interface OrderResponse {
  orderId: string;
  user: {
    userId: string;
    name: string;
    lastName: string;
  };
  orderDate: string;
  status: string;
  totalAmount: number;
  paymentType: PaymentType;
  itemsSummaryJson: any[];
  pointsEarned: number;
  pointsUsed: number;
}

export interface OrderListResponse {
  total: number;
  page: number;
  pageSize: number;
  orders: OrderResponse[];
}

export function transformCartItemToOrderItem(item: TCustomizedProduct): OrderItem {
  return {
    productId: item.product_id,
    productName: item.product_name,
    productImage: item.product_image,
    quantity: item.quantity,
    basePrice: item.base_price,
    priceAtPurchase: item.price_at_purchase,
    details: item.details,
    customizations: item.customizations.map((c) => ({
      optionId: c.option_id,
      optionName: c.option_name,
      groupName: c.group_name,
      extraCostAtPurchase: c.extra_cost_at_purchase,
    })),
  };
}
