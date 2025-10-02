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
    mutationFn: AUTH_SERVICE.login,

    onSuccess: async ({ access_token, refresh_token }, variables) => {
      await AsyncStorage.setItem("accessToken", access_token);
      await AsyncStorage.setItem("refreshToken", refresh_token);
      router.replace("/(mainpages)/home");
      showSnackbar({ type: "success", message: SUCCESS_TEXTS.LOGIN_SUCCESS });
    },

    onError: async (err: any, variables) => {
      const { code } = formatError(err);

      if (code === ERRORS.E011.code) {
        try {
          await AUTH_SERVICE.resendVerificationCode(variables.email);
          showSnackbar({ 
            type: "success", 
            message: SUCCESS_TEXTS.CODE_RESENT 
          });
        } catch {
          showSnackbar({ 
            type: "error", 
            message: ERRORS.E019.message 
          });
        }
        
        await AsyncStorage.setItem("tempCredentials", JSON.stringify({
          email: variables.email,
          password: variables.password
        }));
        
        showSnackbar({ type: "error", message: ERRORS.E011.message });
        router.replace("/(auth)/login");
        throw err;
      }

      showSnackbar({
        type: "error",
        message: ERRORS.INTERNAL_SERVER_ERROR.message,
      });
      throw err;
    },
  });
};
