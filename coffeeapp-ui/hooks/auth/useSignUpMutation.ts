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
          last_name: data.last_name,
          birth_date: data.birth_date,
          email: data.email,
          password: data.password,
          confirmPassword: data.confirmPassword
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
      router.navigate("/(auth)/welcome")
    },

    onError: (err) => {
      const { code } = formatError(err);

      if (code === ERRORS.E003.code){
        setError("email", { message: ERRORS.E003.message});
        return showSnackbar({
          type: "error",
          message: ERRORS.E003.message,
        });
      }
      if(code === ERRORS.E006.code){
        setError("password", {message: ERRORS.E006.message});
        setError("confirmPassword", {message: ERRORS.E006.message});
        return showSnackbar({
          type: "error",
          message: ERRORS.E006.message
        });
      }
      showSnackbar({
        type: "error",
        message: ERRORS.INTERNAL_SERVER_ERROR.message
      })
    }
  });
};
