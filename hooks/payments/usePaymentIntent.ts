import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "../useSnackbar";
import { UseFormSetError } from "react-hook-form";
import { logPayments, logger, LogContext } from "@/utils/logger";
import { TPaymentIntentRequest, TVerificationCodeSchema } from "@/models/Auth";
import { AUTH_SERVICE } from "@/services/auth";
import { SUCCESS_TEXTS } from "@/constants/successTexts";
import { formatError } from "@/utils/errorHandler";
import { ERRORS } from "@/constants/errors/errorList";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PAYMENT_SERVICE } from "@/services/payments";

export const usePaymentIntent = () => {
  const { showSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (data: TPaymentIntentRequest) => {
      logger.setContext(LogContext.PAYMENTS);
      logger.debug("Creating payment intent", {
        amount: data.amount,
        currency: data.currency,
      });
      return PAYMENT_SERVICE.create_payment_intent(data);
    },
    onSuccess: async (data, variables) => {
      logger.setContext(LogContext.PAYMENTS);
      logger.info("Payment intent created successfully", {
        amount: variables.amount,
        currency: variables.currency,
      });
      showSnackbar({
        message: SUCCESS_TEXTS.VERIFIED_CODE,
        type: "success",
      });
    },
    onError: (err, variables) => {
      logger.setContext(LogContext.PAYMENTS);
      const { code } = formatError(err);

      logger.error("Failed to create payment intent", err as Error, {
        amount: variables.amount,
        currency: variables.currency,
        errorCode: code,
      });

      if (code === ERRORS.E007.code || code === ERRORS.E008.code) {
        return showSnackbar({
          message: ERRORS.E007.message,
          type: "error",
        });
      }
      showSnackbar({
        message: ERRORS.INTERNAL_SERVER_ERROR.message,
        type: "error",
      });
    },
  });
};

