import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import {
  TPaymentIntentRequest,
} from "@/models/Auth";
import {
  TPaymentIntentResponse,
} from "@/models/Common";

export const PAYMENT_SERVICE = {
  async create_payment_intent(
    paymentInfo: TPaymentIntentRequest,
  ): Promise<TPaymentIntentResponse> {
    console.log("hola")
    const { data } = await HTTP.post<TPaymentIntentResponse>(
      URL_PATHS.PAYMENTS.CREATE_PAYMENT_INTENT,
      paymentInfo
    );
    return data;
  },
};
