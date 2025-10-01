import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "../useSnackbar";
import { UseFormSetError } from "react-hook-form";
import { TVerificationCodeSchema } from "@/models/Auth";
import { AUTH_SERVICE } from "@/services/auth";
import { SUCCESS_TEXTS } from "@/constants/successTexts";
import { formatError } from "@/utils/errorHandler";
import { ERRORS } from "@/constants/errors/errorList";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const useVerifyAccountCodeMutation = (
  setError: UseFormSetError<TVerificationCodeSchema>,
) => {
  const { showSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (data: TVerificationCodeSchema) =>
      AUTH_SERVICE.verifyAccountVerificationCode(data),
    onSuccess: async () => {
      showSnackbar({
        message: SUCCESS_TEXTS.VERIFIED_CODE,
        type: "success",
      });

      const tempCredentials = await AsyncStorage.getItem("tempCredentials");
      if (tempCredentials) {
        try {
          const { email, password } = JSON.parse(tempCredentials);
          const loginResponse = await AUTH_SERVICE.login({ email, password });
          
          await AsyncStorage.setItem("accessToken", loginResponse.access_token);
          await AsyncStorage.setItem("refreshToken", loginResponse.refresh_token);

          await AsyncStorage.removeItem("tempCredentials");
          router.replace("/(mainpages)/home");
        } catch (error) {
          await AsyncStorage.removeItem("tempCredentials");
          router.navigate("/(auth)/login");
        }
      } else {
        router.navigate("/(auth)/login");
      }
    },
    onError: (err) => {
      const { code } = formatError(err);

      if (code === ERRORS.E007.code || code === ERRORS.E008.code) {
        setError("code", { message: ERRORS.E007.message });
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
