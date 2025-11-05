import { useMutation } from "@tanstack/react-query";
import { PAYMENT_SERVICE } from "@/services/payments";
import { useSnackbar } from "../useSnackbar";
import { formatError } from "@/utils/errorHandler";
import { ERRORS } from "@/constants/errors/errorList";
import { SUCCESS_TEXTS } from "@/constants/successTexts";

export const usePayWithSavedMethod = () => {
  const { showSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (data: {
      amount: number;
      currency: string;
      customer_id: string;
      payment_method_id: string;
    }) => PAYMENT_SERVICE.pay_with_saved_method(data),

    onSuccess: () => {
      showSnackbar({
        message: SUCCESS_TEXTS.PAYMENT_SUCCESS,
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
