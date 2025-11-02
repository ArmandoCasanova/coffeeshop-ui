import { useMutation } from "@tanstack/react-query";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { TSignInSchema } from "@/models/Auth";
import { AUTH_SERVICE } from "@/services/auth";
import { useSnackbar } from "../useSnackbar";
import { TLoginTokens } from "@/models/Common";

import { ERRORS } from "@/constants/errors/errorList"; 
import { SUCCESS_TEXTS } from "@/constants/successTexts";

export const useLoginMutation = () => {
  const { showSnackbar } = useSnackbar();

  return useMutation<TLoginTokens, Error, TSignInSchema>({
    mutationFn: AUTH_SERVICE.login,

    onSuccess: async ({ accessToken, refreshToken, role }) => {
      await AsyncStorage.setItem("accessToken", accessToken);
      await AsyncStorage.setItem("refreshToken", refreshToken);

      if (role.toUpperCase() === "ADMIN" || role.toUpperCase() === "STAFF") {
        router.replace("/(mainpages)/orders");
      } else {
        router.replace("/(mainpages)/home");
      }
      showSnackbar({ type: "success", message: SUCCESS_TEXTS.LOGIN_SUCCESS });
    },

    onError: (err: any) => {
      if (err?.response?.status === 403) {
        showSnackbar({ type: "warning", message: ERRORS.E011.message });
        router.replace("/(auth)/password-reset-code");
        return;
      }
      showSnackbar({
        type: "error",
        message: "Correo o contraseña incorrectos",
      });
    },
  });
};