import { useMutation } from "@tanstack/react-query";
import { PAYMENT_SERVICE } from "@/services/payments";
import { useSnackbar } from "../useSnackbar";
import { formatError } from "@/utils/errorHandler";
import { ERRORS } from "@/constants/errors/errorList";
import { SUCCESS_TEXTS } from "@/constants/successTexts";

export const useDeletePaymentMethod = () => {
  const { showSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (paymentMethodId: string) =>
      PAYMENT_SERVICE.delete_payment_method(paymentMethodId),

    onSuccess: () => {
      showSnackbar({
        message: SUCCESS_TEXTS.CARD_DELETED,
        type: "success",
      });
    },

    onError: (err) => {
      const { code } = formatError(err);
      showSnackbar({
        message: ERRORS[code]?.message || ERRORS.INTERNAL_SERVER_ERROR.message,
        type: "error",
      });
    },
  });
};
