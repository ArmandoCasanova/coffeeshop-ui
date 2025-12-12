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
      logger.setContext(LogContext.PAYMENTS);
      const { data } = await HTTP.post<TPaymentIntentResponse>(
        URL_PATHS.PAYMENTS.CREATE_PAYMENT_INTENT,
        paymentInfo
      );
      logPayments.info("Payment intent created successfully", {
        amount: paymentInfo.amount,
        currency: paymentInfo.currency,
        paymentIntentId: data.client_secret?.split('_secret_')[0],
      });
      return data;
    } catch (error) {
      logPayments.error("Failed to create payment intent", error as Error, {
        amount: paymentInfo.amount,
        currency: paymentInfo.currency,
      });
      throw error;
    }
  },

  async create_setup_intent(userId: string): Promise<TSetupIntentResponse> {
    try {
      logger.setContext(LogContext.PAYMENTS);
      const { data } = await HTTP.post<TSetupIntentResponse>(
        `${URL_PATHS.PAYMENTS.CREATE_SETUP_INTENT}/${userId}`
      );
      logPayments.info("Setup intent created successfully", { userId });
      return data;
    } catch (error) {
      logPayments.error("Failed to create setup intent", error as Error, { userId });
      throw error;
    }
  },

  async get_or_create_customer(userId: string): Promise<{ customer_id: string }> {
    try {
      logger.setContext(LogContext.PAYMENTS);
      const { data } = await HTTP.get<{ customer_id: string }>(
        `${URL_PATHS.PAYMENTS.GET_OR_CREATE_CUSTOMER}/${userId}`
      );
      logger.debug("Customer retrieved or created", {
        userId,
        customerId: data.customer_id,
      });
      return data;
    } catch (error) {
      logPayments.error("Failed to get or create customer", error as Error, { userId });
      throw error;
    }
  },

  async create_ephemeral_key(userId: string, apiVersion?: string): Promise<any> {
    try {
      logger.setContext(LogContext.PAYMENTS);
      const headers: Record<string, string> = {};
      if (apiVersion) headers["Stripe-Version"] = apiVersion;
      const { data } = await HTTP.post<any>(
        `${URL_PATHS.PAYMENTS.CREATE_EPHEMERAL_KEY}/${userId}`,
        {},
        { headers }
      );
      logger.debug("Ephemeral key created successfully", { userId });
      return data;
    } catch (error) {
      logPayments.error("Failed to create ephemeral key", error as Error, { userId });
      throw error;
    }
  },

  async log_mobile_error(payload: { message: string; stack?: string; context?: any }) {
    try {
      logger.setContext(LogContext.PAYMENTS);
      await HTTP.post(`${URL_PATHS.PAYMENTS.MOBILE_ERROR_LOG}`, payload);
      logger.warn("Mobile error logged", undefined, payload);
    } catch (error) {
      logger.debug("Failed to log mobile error to backend");
    }
  },

  async list_payment_methods(
    user_id: string
  ): Promise<TListPaymentMethodsResponse> {
    try {
      logger.setContext(LogContext.PAYMENTS);
      const { data } = await HTTP.get<TListPaymentMethodsResponse>(
        `${URL_PATHS.PAYMENTS.LIST_PAYMENT_METHODS}/${user_id}`
      );
      logger.debug("Payment methods retrieved", {
        userId: user_id,
        count: data.payment_methods?.length || 0,
      });
      return data;
    } catch (error) {
      logPayments.error("Failed to list payment methods", error as Error, {
        userId: user_id,
      });
      throw error;
    }
  },

  async pay_with_saved_method(
    payload: TPayWithSavedMethodRequest
  ): Promise<TGenericResponse> {
    try {
      logger.setContext(LogContext.PAYMENTS);
      const { data } = await HTTP.post<TGenericResponse>(
        URL_PATHS.PAYMENTS.PAY_WITH_SAVED_METHOD,
        payload
      );
      logPayments.logPayment(
        "Payment with saved method",
        payload.amount || 0,
        payload.currency || "USD",
        "completed",
        payload.user_id,
        { paymentMethodId: payload.payment_method_id }
      );
      return data;
    } catch (error) {
      logPayments.logPayment(
        "Payment with saved method",
        payload.amount || 0,
        payload.currency || "USD",
        "failed",
        payload.user_id,
        { paymentMethodId: payload.payment_method_id, error: (error as Error).message }
      );
      throw error;
    }
  },

  async delete_payment_method(paymentMethodId: string): Promise<TGenericResponse> {
    try {
      logger.setContext(LogContext.PAYMENTS);
      const { data } = await HTTP.delete<TGenericResponse>(
        `${URL_PATHS.PAYMENTS.DELETE_PAYMENT_METHOD}/${paymentMethodId}`
      );
      logger.info("Payment method deleted successfully", { paymentMethodId });
      return data;
    } catch (error) {
      logPayments.error("Failed to delete payment method", error as Error, {
        paymentMethodId,
      });
      throw error;
    }
  },
};

