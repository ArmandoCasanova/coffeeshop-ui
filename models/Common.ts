import { Control } from "react-hook-form";

export type ReactHookFormControl = Control<any, object>;

export type TSingleDataResponse<T> = {
  status: number;
  statusMessage: string;
  data: T;
};
export type TNoContentStatusResponse = {
  status: number;
};

export type TLoginTokens = {
  userId: string;
  email: string;
  name: string;
  lastName: string;
  role: "admin" | "customer" | "staff" | "ADMIN" | "CUSTOMER" | "STAFF";
  accessToken: string;
  refreshToken: string;
  isVerified: boolean;
};

export type TPaymentIntentResponse = {
  client_secret: string,
  payment_intent_id: string
}

export type TSignUpToken = {
  user_id: number;
  role: "ADMIN" | "CUSTOMER" | "STAFF";
  name: string;
  email: string;
  points: number;
  is_verified: boolean;
  createdAt: string;
  updatedAt: string;
};



