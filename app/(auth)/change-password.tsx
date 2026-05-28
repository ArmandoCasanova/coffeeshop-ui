import React, { useEffect, useRef } from "react";
import { View, Text, Image, Animated } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MainButton } from "../../components/MainButton";
import { getKeyboardSettings } from "@/utils/keyboardUtils";
import { PasswordFields } from "../../components/PasswordFields";
import { useSnackbar } from "@/hooks/useSnackbar";
import { ERROR_TEXTS } from "@/constants/errors/errorTexts";
import { validatePasswordMatch } from "@/utils/auth";
import { onlyPasswordSchema } from "@/schemas/authSchema";
import { TChangePassWordResetSchema } from "@/models/Auth";
import { useResetPasswordMutation } from "@/hooks/auth/useResetPasswordMutation";

export const unstable_settings = { initialRouteName: "change-password" };
export const options = { headerShown: false };

export default function ChangePassword() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();
  const { showSnackbar } = useSnackbar();
  const formMethods = useForm<TChangePassWordResetSchema>({
    resolver: zodResolver(onlyPasswordSchema),
    mode: "onSubmit",
  });

  const { handleSubmit, setError } = formMethods;
  const { mutate: resetPassword, isPending } = useResetPasswordMutation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  const keyboardSettings = getKeyboardSettings();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateY]);

  const handleOnSubmit = (data: TChangePassWordResetSchema) => {
    if (!validatePasswordMatch(data.password, data.confirmPassword)) {
      setError("password", { message: ERROR_TEXTS.INVALID_PASSWORDS_MATCH_FIELD });
      setError("confirmPassword", { message: ERROR_TEXTS.INVALID_PASSWORDS_MATCH_FIELD });
      showSnackbar({ message: ERROR_TEXTS.INVALID_PASSWORDS_MATCH_ALERT, type: "error" });
      return;
    }

    resetPassword({ email, password: data.password });
  };

  const onInvalidForm = () => {
    showSnackbar({ message: ERROR_TEXTS.ALERT_REQUIRED_FIELD, type: "warning" });
  };

  return (
    <Animated.View
      className="flex-1 bg-loginbg"
      style={{ opacity: fadeAnim, transform: [{ translateY }] }}
    >
      <KeyboardAwareScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, padding: 24, paddingBottom: 40 }}
        {...keyboardSettings}
      >
        <View className="relative items-center mt-6 h-60">
          <Image
            source={require("../../assets/images/granos.png")}
            className="w-full h-full"
            style={{ marginLeft: 163 }}
            resizeMode="contain"
          />
        </View>

        <View className="flex-1 mt-2">
          <Text className="font-poppinsBold text-2xl text-black mb-2">
            Actualiza tu contraseña
          </Text>
          <Text className="font-poppinsRegular text-black mb-6 text-sm">
            Ingresa tu nueva contraseña para continuar.
          </Text>

          <FormProvider {...formMethods}>
            <View>
              <PasswordFields />
              <View className="mb-6 mt-2">
                <MainButton
                  testID="btn-cambiar-contrasena"
                  mainText="Cambiar contraseña"
                  onPress={handleSubmit(handleOnSubmit, onInvalidForm)}
                  disabled={isPending}
                />
              </View>
            </View>
          </FormProvider>
        </View>
      </KeyboardAwareScrollView>
    </Animated.View>
  );
}
