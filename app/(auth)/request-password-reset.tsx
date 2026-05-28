import { useForm } from "react-hook-form";
import { IMAGES } from "@/constants/images";
import React, { useEffect, useState } from "react";
import { MainButton } from "@/components/MainButton";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  useWindowDimensions,
  Keyboard,
  ScrollView,
} from "react-native";
import InputField from "@/components/InputField/InputField";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackButton } from "@/components/BackButton";
import { router } from "expo-router";
import { useRequestChangePasswordMutation } from "@/hooks/auth/useRequestChangePasswordMutation";

type FormData = {
  email: string;
};

function RequestPasswordReset() {
  const { height } = useWindowDimensions();
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const isCompactView = height < 700 || (Platform.OS === "android" && isKeyboardVisible);
  const { control, handleSubmit } = useForm<FormData>({
    defaultValues: { email: "" },
  });
  const requestChangePasswordMutation = useRequestChangePasswordMutation();

  const onSubmit = (data: FormData) => {
    requestChangePasswordMutation.mutate(data);
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener("keyboardDidShow", () =>
      setIsKeyboardVisible(true)
    );
    const keyboardDidHideListener = Keyboard.addListener("keyboardDidHide", () =>
      setIsKeyboardVisible(false)
    );
    return () => {
      keyboardDidHideListener?.remove();
      keyboardDidShowListener?.remove();
    };
  }, []);

  const titleClasses = isCompactView ? "text-2xl mb-4" : "text-4xl mb-6";
  const subtitleClasses = isCompactView ? "text-base mb-4" : "text-lg mb-8";
  const imageHeight = isCompactView ? height * 0.18 : height * 0.25;

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-back_color-300"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView className="flex-1">
        <View className="pt-4">
          <View className="items-center">
            <Image source={IMAGES.Logo} className="h-24 w-44" resizeMode="contain" />
          </View>
          <View className="absolute top-4 left-7">
            <BackButton onPress={() => router.replace("/login")} />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          className="flex-1 mt-4"
        >
          <View className="px-7 py-4">
            <Text className={`font-bold text-brown-300 text-center ${titleClasses}`}>
              ¿Olvidaste tu contraseña?
            </Text>
            <Text className={`font-semibold text-black text-center ${subtitleClasses}`}>
              No te preocupes, ingresa el correo con el que te registraste y sigue las instrucciones.
            </Text>

            <View className="items-center my-2">
              <Image
                source={IMAGES.ForgetPasswordImage}
                style={{ height: imageHeight, width: "50%" }}
                resizeMode="contain"
              />
            </View>

            <View className="w-full">
              <InputField
                name="email"
                label="Email"
                placeholder="Ingresa tu correo electrónico"
                control={control}
                required
              />

              <MainButton
                testID="btn-solicitar-codigo"
                mainText={
                  requestChangePasswordMutation.isPending
                    ? "Enviando..."
                    : "Solicitar código"
                }
                onPress={handleSubmit(onSubmit)}
                className="w-full mt-8"
                style={{ height: 50 }}
                disabled={requestChangePasswordMutation.isPending}
                isLoading={requestChangePasswordMutation.isPending} 
              />
            </View>

            <View>
              <Text className="text-center text-gray-500 text-sm mt-6">
                ¿Recordaste tu contraseña?{" "}
                <Text
                  className="text-brown-300 font-bold"
                  onPress={() => router.replace("/(auth)/login")}
                >
                  Inicia sesión
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

export default RequestPasswordReset;
