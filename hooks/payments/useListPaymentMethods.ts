import { useMutation } from "@tanstack/react-query";
import { PAYMENT_SERVICE } from "@/services/payments";
import { useSnackbar } from "../useSnackbar";
import { formatError } from "@/utils/errorHandler";
import { ERRORS } from "@/constants/errors/errorList";

export const useListPaymentMethods = () => {
  const { showSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (customerId: string) =>
      PAYMENT_SERVICE.list_payment_methods(customerId),
    onError: (err) => {
      const { code } = formatError(err);
      showSnackbar({
        message: ERRORS[code]?.message || ERRORS.INTERNAL_SERVER_ERROR.message,
        type: "error",
      });
    },
  });
};
