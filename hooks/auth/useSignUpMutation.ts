import { useSnackbar } from '../useSnackbar'
import { useMutation } from '@tanstack/react-query';
import { TSignUp, TSignUpSchema } from '@/models/Auth';
import { AUTH_SERVICE } from '@/services/auth';
import { SUCCESS_TEXTS } from '@/constants/successTexts';
import { router } from 'expo-router';
import { formatError } from '@/utils/errorHandler';
import { ERRORS } from '@/constants/errors/errorList';
import { UseFormSetError } from 'react-hook-form';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useSingUpMutation = (
  setError: UseFormSetError<TSignUpSchema>
) => {
  const { showSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (data: TSignUp) =>
        AUTH_SERVICE.signUp({
          name: data.name,
          last_name: data.lastName,
          birth_date: data.birthDate,
          email: data.email,
          password: data.password
        }),
    
    onSuccess: async (response, variables) => {
      await AsyncStorage.setItem("tempCredentials", JSON.stringify({
        email: variables.email,
        password: variables.password
      }));

      showSnackbar({
        message: SUCCESS_TEXTS.SIGN_UP,
        type: "success"
      });
      
      router.replace({
        pathname: "/(auth)/password-reset-code",
        params: { email: variables.email }
      });
    },

    onError: (err) => {
      let backendMessage = "";
      let backendCode = "";
      const axiosResponse = (err && typeof err === "object" && "response" in err) ? (err as any).response : undefined;
      if (axiosResponse?.data?.detail) {
        if (typeof axiosResponse.data.detail === "object") {
          backendMessage = axiosResponse.data.detail.statusMessage || "";
          backendCode = axiosResponse.data.detail.error?.code || "";
        } else if (typeof axiosResponse.data.detail === "string") {
          backendMessage = axiosResponse.data.detail;
        }
      }

      const { code } = formatError(err);

      if (code === ERRORS.E003.code || backendCode === ERRORS.E003.code) {
        setError("email", { message: ERRORS.E003.message });
        return showSnackbar({
          type: "error",
          message: ERRORS.E003.message,
        });
      }
      if (code === ERRORS.E006.code) {
        setError("password", { message: ERRORS.E006.message });
        setError("confirmPassword", { message: ERRORS.E006.message });
        return showSnackbar({
          type: "error",
          message: ERRORS.E006.message
        });
      }
      if (backendMessage) {
        return showSnackbar({
          type: "error",
          message: backendMessage,
        });
      }
      showSnackbar({
        type: "error",
        message: ERRORS.INTERNAL_SERVER_ERROR.message
      })
    }
  });
};
