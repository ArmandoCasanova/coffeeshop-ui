import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import { logPayments, logger, LogContext } from "@/utils/logger";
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
    try {
      const { data } = await HTTP.post<TPaymentIntentResponse>(
        URL_PATHS.PAYMENTS.CREATE_PAYMENT_INTENT,
        paymentInfo
      );
      logPayments.info("Payment intent created");
      return data;
    } catch (error) {
      logPayments.error("Failed to create payment intent", error as Error);
      throw error;
    }
  },

  async create_setup_intent(userId: string): Promise<TSetupIntentResponse> {
    try {
      const { data } = await HTTP.post<TSetupIntentResponse>(
        `${URL_PATHS.PAYMENTS.CREATE_SETUP_INTENT}/${userId}`
      );
      logPayments.info("Setup intent created");
      return data;
    } catch (error) {
      logPayments.error("Failed to create setup intent", error as Error);
      throw error;
    }
  },

  async get_or_create_customer(userId: string): Promise<{ customer_id: string }> {
    try {
      const { data } = await HTTP.get<{ customer_id: string }>(
        `${URL_PATHS.PAYMENTS.GET_OR_CREATE_CUSTOMER}/${userId}`
      );
      return data;
    } catch (error) {
      logPayments.error("Failed to get or create customer", error as Error);
      throw error;
    }
  },

  async create_ephemeral_key(userId: string, apiVersion?: string): Promise<any> {
    try {
      const headers: Record<string, string> = {};
      if (apiVersion) headers["Stripe-Version"] = apiVersion;
      const { data } = await HTTP.post<any>(
        `${URL_PATHS.PAYMENTS.CREATE_EPHEMERAL_KEY}/${userId}`,
        {},
        { headers }
      );
      return data;
    } catch (error) {
      logPayments.error("Failed to create ephemeral key", error as Error);
      throw error;
    }
  },

  async log_mobile_error(payload: { message: string; stack?: string; context?: any }) {
    try {
      await HTTP.post(`${URL_PATHS.PAYMENTS.MOBILE_ERROR_LOG}`, payload);
    } catch (error) {
    }
  },

  async list_payment_methods(
    user_id: string
  ): Promise<TListPaymentMethodsResponse> {
    try {
      const { data } = await HTTP.get<TListPaymentMethodsResponse>(
        `${URL_PATHS.PAYMENTS.LIST_PAYMENT_METHODS}/${user_id}`
      );
      return data;
    } catch (error) {
      logPayments.error("Failed to list payment methods", error as Error);
      throw error;
    }
  },

  async pay_with_saved_method(
    payload: TPayWithSavedMethodRequest
  ): Promise<TGenericResponse> {
    try {
      const { data } = await HTTP.post<TGenericResponse>(
        URL_PATHS.PAYMENTS.PAY_WITH_SAVED_METHOD,
        payload
      );
      logPayments.info("Payment completed");
      return data;
    } catch (error) {
      logPayments.error("Payment failed", error as Error);
      throw error;
    }
  },

  async delete_payment_method(paymentMethodId: string): Promise<TGenericResponse> {
    try {
      const { data } = await HTTP.delete<TGenericResponse>(
        `${URL_PATHS.PAYMENTS.DELETE_PAYMENT_METHOD}/${paymentMethodId}`
      );
      logPayments.info("Payment method deleted");
      return data;
    } catch (error) {
      logPayments.error("Failed to delete payment method", error as Error);
        paymentMethodId,
      });
      throw error;
    }
  },
};

