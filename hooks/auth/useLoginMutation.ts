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
    
    onSuccess: async (data) => {
      const { accessToken, refreshToken, role, userId, name, lastName, email } = data;
      await AsyncStorage.setItem("accessToken", accessToken);
      await AsyncStorage.setItem("refreshToken", refreshToken);
      if (userId) await AsyncStorage.setItem("userId", userId);
      if (name) await AsyncStorage.setItem("userName", name);
      if (lastName) await AsyncStorage.setItem("userLastName", lastName);
      if (email) await AsyncStorage.setItem("userEmail", email);

      if (role && (role.toUpperCase() === "ADMIN" || role.toUpperCase() === "STAFF")) {
        router.replace("/(mainpages)/orders");
      } else {
        router.replace("/(mainpages)/home");
      }
      showSnackbar({ type: "success", message: SUCCESS_TEXTS.LOGIN_SUCCESS });
    },

    onError: (err: any, variables) => {
      if (err?.response?.status === 403) {
        showSnackbar({ type: "warning", message: ERRORS.E011.message });
        router.replace({
          pathname: "/(auth)/password-reset-code",
          params: { email: variables.email }
        });
        return;
      }
      showSnackbar({
        type: "error",
        message: "Correo o contraseña incorrectos",
      });
    },
  });
};