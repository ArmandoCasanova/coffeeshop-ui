import { useMutation } from "@tanstack/react-query";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

import { TSignInSchema } from "@/models/Auth";
import { AUTH_SERVICE } from "@/services/auth";
import { useSnackbar } from "../useSnackbar";
import { formatError } from "@/utils/errorHandler";
import { ERRORS } from "@/constants/errors/errorList";
import { SUCCESS_TEXTS } from "@/constants/successTexts";
import { TLoginTokens } from "@/models/Common";

export const useLoginMutation = () => {
  const { showSnackbar } = useSnackbar();

  return useMutation<TLoginTokens, unknown, TSignInSchema>({
    mutationFn: async (data) => {
      const res = await AUTH_SERVICE.login(data);

      // Aseguramos que cualquier error del backend lance una excepción
      if (!res || (res as any).status >= 400) {
        throw res;
      }

      return res;
    },

    onSuccess: async ({ access_token, refresh_token, rol }) => {
      await AsyncStorage.setItem("accessToken", access_token);
      await AsyncStorage.setItem("refreshToken", refresh_token);

      if (rol === "ADMIN") {
        router.replace("/(mainpages)/orders");
      } else if (rol === "STAFF") {
        router.replace("/(mainpages)/orders");
      } else {
        router.replace("/(mainpages)/home");
      }

      showSnackbar({ type: "success", message: SUCCESS_TEXTS.LOGIN_SUCCESS });
    },

    onError: (err: any) => {
      const { code, message } = formatError(err);

      if (code === ERRORS.E011.code) {
        showSnackbar({ type: "error", message: ERRORS.E011.message });
        router.replace("/(auth)/password-reset-code");
        return;
      }

      if (code === "403" || message === "User is not verified") {
        showSnackbar({ type: "error", message: "Usuario no verificado" });
        router.replace("/(auth)/password-reset-code");
        return;
      }

      showSnackbar({
        type: "error",
        message: "Datos incorrectos",
      });
    },
  });
};
