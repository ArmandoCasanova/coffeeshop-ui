import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "../useSnackbar";
import { UseFormSetError } from "react-hook-form";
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
    mutationFn: (data: TPaymentIntentRequest) =>
    PAYMENT_SERVICE.create_payment_intent(data),
    onSuccess: async () => {
      showSnackbar({
        message: SUCCESS_TEXTS.VERIFIED_CODE,
        type: "success",
      });

    },
    onError: (err) => {
      const { code } = formatError(err);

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
