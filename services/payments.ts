import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import {
  TPaymentIntentRequest,
  TPayWithSavedMethodRequest,
} from "@/models/Auth";
import {
  TPaymentIntentResponse,
  TSetupIntentResponse,
  TListPaymentMethodsResponse,
  TGenericResponse,
} from "@/models/Common";

export const PAYMENT_SERVICE = {
  async create_payment_intent(
    paymentInfo: TPaymentIntentRequest
  ): Promise<TPaymentIntentResponse> {
    const { data } = await HTTP.post<TPaymentIntentResponse>(
      URL_PATHS.PAYMENTS.CREATE_PAYMENT_INTENT,
      paymentInfo
    );
    return data;
  },

  async create_setup_intent(userId: string): Promise<TSetupIntentResponse> {
    const { data } = await HTTP.post<TSetupIntentResponse>(
      `${URL_PATHS.PAYMENTS.CREATE_SETUP_INTENT}/${userId}`
    );
    return data;
  },

  async get_or_create_customer(userId: string): Promise<{ customer_id: string }> {
    const { data } = await HTTP.get<{ customer_id: string }>(
      `${URL_PATHS.PAYMENTS.GET_OR_CREATE_CUSTOMER}/${userId}`
    );
    return data;
  },

  async create_ephemeral_key(userId: string, apiVersion?: string): Promise<any> {
    const headers: Record<string, string> = {};
    if (apiVersion) headers["Stripe-Version"] = apiVersion;
    const { data } = await HTTP.post<any>(
      `${URL_PATHS.PAYMENTS.CREATE_EPHEMERAL_KEY}/${userId}`,
      {},
      { headers }
    );
    return data;
  },

  async log_mobile_error(payload: { message: string; stack?: string; context?: any }) {
    try {
      await HTTP.post(`${URL_PATHS.PAYMENTS.MOBILE_ERROR_LOG}`, payload);
    } catch {}
  },

  async list_payment_methods(
    user_id: string
  ): Promise<TListPaymentMethodsResponse> {
    const { data } = await HTTP.get<TListPaymentMethodsResponse>(
      `${URL_PATHS.PAYMENTS.LIST_PAYMENT_METHODS}/${user_id}`
    );
    return data;
  },

  async pay_with_saved_method(
    payload: TPayWithSavedMethodRequest
  ): Promise<TGenericResponse> {
    const { data } = await HTTP.post<TGenericResponse>(
      URL_PATHS.PAYMENTS.PAY_WITH_SAVED_METHOD,
      payload
    );
    return data;
  },

  async delete_payment_method(paymentMethodId: string): Promise<TGenericResponse> {
    const { data } = await HTTP.delete<TGenericResponse>(
      `${URL_PATHS.PAYMENTS.DELETE_PAYMENT_METHOD}/${paymentMethodId}`
    );
    return data;
  },
};
