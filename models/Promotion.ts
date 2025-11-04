export enum DiscountType {
  PERCENTAGE = "percentage",
  FIXED_AMOUNT = "fixed_amount",
}

export interface Promotion {
  promotionId: string;
  code: string;
  discountType: DiscountType;
  discountValue: number;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface PromotionValidationRequest {
  code: string;
}

export interface PromotionValidationResponse {
  valid: boolean;
  promotion?: Promotion;
  message?: string;
}

export interface AppliedPromotion {
  promotion: Promotion;
  discountAmount: number;
}
