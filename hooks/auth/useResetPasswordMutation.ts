import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "../useSnackbar";
import { AUTH_SERVICE } from "@/services/auth";
import { SUCCESS_TEXTS } from "@/constants/successTexts";
import { router } from "expo-router";
import { formatError } from "@/utils/errorHandler";
import { ERRORS } from "@/constants/errors/errorList";

type TResetPassword = { email: string; password: string };

export const useResetPasswordMutation = () => {
  const { showSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (data: TResetPassword) => AUTH_SERVICE.resetPassword(data),
    onSuccess: () => {
      showSnackbar({ message: SUCCESS_TEXTS.PASSWORD_CHANGED, type: "success" });
      router.replace("/(auth)/login");
    },
    onError: (err) => {
      const { code } = formatError(err);
      if (code === ERRORS.E010.code) {
        return showSnackbar({ type: "error", message: ERRORS.E010.message });
      }
      showSnackbar({ type: "error", message: ERRORS.INTERNAL_SERVER_ERROR.message });
    },
  });
};
