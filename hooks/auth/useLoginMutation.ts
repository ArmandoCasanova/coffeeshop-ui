import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import { TSignInSchema } from "@/models/Auth";
import { AUTH_SERVICE } from "@/services/auth";
import { useSnackbar } from "../useSnackbar";
import { TLoginTokens } from "@/models/Common";
import { useAuth } from "@/context";
import { ERRORS } from "@/constants/errors/errorList"; 
import { SUCCESS_TEXTS } from "@/constants/successTexts";

export const useLoginMutation = () => {
  const { showSnackbar } = useSnackbar();
  const { login } = useAuth();

  return useMutation<TLoginTokens, Error, TSignInSchema>({
    mutationFn: AUTH_SERVICE.login,
    
    onSuccess: async (data) => {
      const { accessToken, refreshToken, role, userId, name, lastName, email, isVerified } = data;
      
      await login(
        {
          userId: userId || '',
          name: name || '',
          lastName: lastName || '',
          email: email || '',
          rol: role as any || 'customer',
          isVerified: isVerified || false,
        },
        {
          accessToken,
          refreshToken,
        }
      );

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