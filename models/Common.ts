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
  user_id: string;
  email: string;
  name: string;
  last_name: string;
  role: "ADMIN" | "CUSTOMER" | "STAFF";
  access_token: string;
  refresh_token: string;
  is_verified: boolean;
};

export type TSignUpToken = {
  user_id: number;
  rol: "ADMIN" | "CUSTOMER" | "STAFF";
  name: string;
  email: string;
  points: number;
  is_verified: boolean;
  createdAt: string;
  updatedAt: string;
};



