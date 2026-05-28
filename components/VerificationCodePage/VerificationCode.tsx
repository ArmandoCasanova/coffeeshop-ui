import { BackButton } from "@/components/BackButton";
import { CodeInput } from "@/components/CodeInput";
import { MainButton } from "@/components/MainButton";
import { CODE_LENGTH } from "@/constants/defaultValues/verificationCodes";
import { useSnackbar } from "@/hooks/useSnackbar";
import React, { useEffect, useRef } from "react";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  Text,
  View,
  Platform,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IMAGES } from "@/constants/images";
import { TextInput } from "react-native";

type VerificationCodeProps = {
  title?: string;
  email?: string;
  focusedBgColor?: string;
  unfocusedBgColor?: string;
  focusedTextColor?: string;
  unfocusedTextColor?: string;
  borderColor?: string;
  onSubmit: (code: string, resetInputs: () => void) => void;
  onResend?: () => void;
  isLoading?: boolean;
  isResending?: boolean;
};

const VerificationCode = ({
  title,
  email,
  focusedBgColor,
  unfocusedBgColor,
  focusedTextColor,
  unfocusedTextColor,
  borderColor,
  onSubmit = () => {},
  onResend,
  isLoading,
  isResending = false,
}: VerificationCodeProps) => {
  const [code, setCode] = useState(Array(CODE_LENGTH).fill(""));
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);


  const inputRefs = useRef(
    Array.from({ length: CODE_LENGTH }, () =>
      React.createRef<TextInput>()
    )
  );

  const { showSnackbar } = useSnackbar();

  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setIsButtonDisabled(false);
    }
  }, [seconds]);

  const handleChange = (val: string, idx: number) => {
    if (!/^\d*$/.test(val)) return;
    const newCode = [...code];
    newCode[idx] = val;
    setCode(newCode);

    if (val && idx < CODE_LENGTH - 1) {
      inputRefs.current[idx + 1].current?.focus();
    }
  };

  const handleFocus = (idx: number) => setFocusedIndex(idx);
  const handleBlur = () => setFocusedIndex(-1);

  const isCodeComplete = code.every((v) => v !== "");

  const resetInputs = () => {
    setCode(Array(CODE_LENGTH).fill(""));
    inputRefs.current[0].current?.focus();
  };

  const handleSubmit = () => {
    if (!isCodeComplete) {
      showSnackbar({
        type: "error",
        message: `Completa los ${CODE_LENGTH} dígitos`,
      });
      return;
    }
    onSubmit(code.join(""), resetInputs);
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-{#F4F5F0}"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView className="flex-1">
        <View className="pt-4">
          <View className="items-center">
            <Image
              source={IMAGES.Logo}
              className="h-24 w-44"
              resizeMode="contain"
            />
          </View>
          <View className="absolute top-4 left-7">
            <BackButton route={'/(auth)/login'} replace />
          </View>
        </View>

        <ScrollView
          className="px-7 flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        >
          <View>
            <Text className="text-3xl font-poppinsBold text-brown-700 text-center mb-3 text-brown-300">
              ¡Correo enviado!
            </Text>
            <Text className="text-xl font-extrabold text-brown-700 text-center mb-8 text-black">
              {title}{" "}
              {email &&
              email.replace(
                /^(.{3})(.*)(@.*)$/,
                (_, a, b, c) => a + (b ? "***" : "") + c
              )}
            </Text>

            <View className="flex-row justify-center items-center mt-16 mb-4 relative h-40">
              <View className="flex-row z-10">
                {code.map((digit, idx) => (
                  <CodeInput
                    key={idx}
                    inputRef={inputRefs.current[idx]}
                    value={digit}
                    onChange={(val) => handleChange(val, idx)}
                    isFocused={focusedIndex === idx}
                    onFocus={() => handleFocus(idx)}
                    onBlur={handleBlur}
                    inputSize="w-20 h-36"
                    focusedBgColor={focusedBgColor}
                    unfocusedBgColor={unfocusedBgColor}
                    focusedTextColor={focusedTextColor}
                    unfocusedTextColor={unfocusedTextColor}
                    placeholderColor="#C9C7C5"
                    borderColor={borderColor}
                  />
                ))}
              </View>
            </View>
            <View className="items-center mt-12">
              <View className="flex-row items-center justify-center">
                <Text className="text-gray-600">¿No recibiste el código?</Text>
                <TouchableOpacity
                  className="ml-2"
                  onPress={() => {
                    if (onResend) {
                      onResend();
                    }
                    setSeconds(60);
                    setIsButtonDisabled(true);
                  }}
                  disabled={isButtonDisabled || isResending}
                >
                  <Text 
                    className={`font-poppinsBold ${isButtonDisabled || isResending ? 'text-gray-400' : 'text-brown-300'}`}
                  >
                    {isResending ? "Enviando..." : "Reenviar"}
                  </Text>
                </TouchableOpacity>
              </View>
              {seconds > 0 && (
                <Text className="text-gray-500 text-sm mt-2">
                  Reenviar en {seconds}s
                </Text>
              )}
            </View>
            <View className="w-full mt-6">
              <MainButton
                testID="btn-continuar-codigo"
                mainText="Continuar"
                onPress={handleSubmit}
                isLoading={isLoading}
                className="w-80 py-3 mt-16"
              />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default VerificationCode;
