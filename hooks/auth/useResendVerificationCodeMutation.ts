import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "../useSnackbar";
import { AUTH_SERVICE } from "@/services/auth";
import { ERRORS } from "@/constants/errors/errorList";

export const useResendVerificationCodeMutation = () => {
  const { showSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (email: string) => AUTH_SERVICE.resendVerificationCode(email),
    onSuccess: () => {
      showSnackbar({
        message: "Código reenviado exitosamente",
        type: "success",
      });
    },
    onError: (err) => {
      showSnackbar({
        message: ERRORS.INTERNAL_SERVER_ERROR.message,
        type: "error",
      });
    },
  });
};
