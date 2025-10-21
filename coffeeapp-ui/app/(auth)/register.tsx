import React, { useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { InputField } from '../../components/InputField';
import MainButton from '../../components/MainButton/MainButton';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Image, Dimensions, Animated } from 'react-native';
import { FormProvider, useForm } from 'react-hook-form';
import { signUpSchema } from '@/schemas/authSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { getKeyboardSettings } from '@/utils/keyboardUtils';
import { useSnackbar } from '@/hooks/useSnackbar';
import { TSignUpSchema } from '@/models/Auth';
import { signUpDefaultValues } from '@/constants/defaultValues/auth';
import { useSingUpMutation } from '@/hooks/auth/useSignUpMutation';
import { validatePasswordMatch } from '@/utils/auth';
import { ERROR_TEXTS } from '@/constants/errors/errorTexts';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { PasswordFields } from '@/components/PasswordFields';
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

 
export const unstable_settings = { initialRouteName: 'register' };

export const options = {
  headerShown: false,
};

export default function SignUp() {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  
  const formMethods = useForm<TSignUpSchema>({
    resolver: zodResolver(signUpSchema),
    mode: "onSubmit", 
    defaultValues: signUpDefaultValues,
  });
  
  const { control, handleSubmit, setError } = formMethods;

  const { mutate: signUp, isPending } = useSingUpMutation(setError);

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

  const handleOnSubmit = (data: TSignUpSchema) => {
    if (!validatePasswordMatch(data.password, data.confirmPassword)) {
      setError("password", {
        message: ERROR_TEXTS.INVALID_PASSWORDS_MATCH_FIELD,
      });
      setError("confirmPassword", {
        message: ERROR_TEXTS.INVALID_PASSWORDS_MATCH_FIELD,
      });
      showSnackbar({
        message: ERROR_TEXTS.INVALID_PASSWORDS_MATCH_ALERT,
        type: "error",
      });
      return;
    }

    const birthDateString = `${data.yy}-${data.mm.padStart(2, '0')}-${data.dd.padStart(2, '0')}`;
    
    const payload = {
      name: data.name,
      lastName: data.last_name,
      birthDate: birthDateString,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword
    };
    signUp(payload);
  };

  const onInvalidForm = () => {
    showSnackbar({ 
      message: ERROR_TEXTS.ALERT_REQUIRED_FIELD, 
      type: "warning" 
    });
  };

  return (
    <Animated.View
      className="flex-1 bg-loginbg"
      style={{
        opacity: fadeAnim,
        transform: [{ translateY }]
      }}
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
            Registro
          </Text>
          <Text className="font-poppinsRegular text-black mb-6 text-sm">
            Lorem ipsum is simply dummy text of the printing and typesetting industry.
          </Text>

          <FormProvider {...formMethods}>
            <View>
              <View className="mb-2">
                <InputField
                  label=""
                  name="name"
                  placeholder="Nombre"
                  control={control}
                  required={true}
                  isPassword={false}
                />
              </View>
              <View className="mb-2">
                <InputField
                  label=""
                  name="last_name"
                  placeholder="Apellido"
                  control={control}
                  required={true}
                  isPassword={false}
                />
              </View>
              <View className="mb-7">
                <View
                  className="bg-white flex-row items-center px-4 rounded-xl"
                  style={{ height: 48 }}
                >
                  <Text className="font-poppinsRegular text-lg text-[#A8A8A8] flex-1">
                    Fecha de nacimiento
                  </Text>

                  <View className="flex-row items-center space-x-2">
                    <View className="bg-gray-input items-center justify-center w-10 h-8 rounded">
                      <InputField
                        name="dd"
                        label=""
                        placeholder="dd"
                        control={control}
                        required={true}
                        isPassword={false}
                        keyboardType="numeric"
                        maxLength={2}
                        inputStyle={{
                          width: "100%",
                          height: "100%",
                          textAlign: "center",
                          textAlignVertical: "center",
                          color: "#000",
                          backgroundColor: "transparent",
                          fontSize: 15,
                          paddingVertical: 0,
                          paddingHorizontal: 0,
                          borderWidth: 0,
                          includeFontPadding: false,
                          lineHeight: 20,
                          transform: [{ translateY: -12 }],
                        }}
                        placeholderTextColor="rgba(0,0,0,0.4)"
                      />
                    </View>

                    <View className="bg-gray-input items-center justify-center w-10 h-8 rounded ml-2">
                      <InputField
                        name="mm"
                        label=""
                        placeholder="mm"
                        control={control}
                        required={true}
                        isPassword={false}
                        keyboardType="numeric"
                        maxLength={2}
                        inputStyle={{
                          width: "100%",
                          height: "100%",
                          textAlign: "center",
                          textAlignVertical: "center",
                          color: "#000",
                          backgroundColor: "transparent",
                          fontSize: 15,
                          paddingVertical: 0,
                          paddingHorizontal: 0,
                          borderWidth: 0,
                          includeFontPadding: false,
                          lineHeight: 20,
                          transform: [{ translateY: -12 }],
                        }}
                        placeholderTextColor="rgba(0,0,0,0.4)"
                      />
                    </View>

                    <View className="bg-gray-input items-center justify-center w-12 h-8 rounded ml-2">
                      <InputField
                        name="yy"
                        label=""
                        placeholder="aaaa"
                        control={control}
                        required={true}
                        isPassword={false}
                        keyboardType="numeric"
                        maxLength={4}
                        inputStyle={{
                          width: "100%",
                          height: "100%",
                          textAlign: "center",
                          textAlignVertical: "center",
                          color: "#000",
                          backgroundColor: "transparent",
                          fontSize: 15,
                          paddingVertical: 0,
                          paddingHorizontal: 0,
                          borderWidth: 0,
                          includeFontPadding: false,
                          lineHeight: 20,
                          transform: [{ translateY: -12 }],
                        }}
                        placeholderTextColor="rgba(0,0,0,0.4)"
                      />
                    </View>
                  </View>
                </View>
              </View>
              <View className="mb-2">
                <InputField
                  label=""
                  name="email"
                  placeholder="Email"
                  control={control}
                  required={true}
                  isPassword={false}
                />
              </View>
              <PasswordFields />

              <View className="mb-6 mt-2">
                <MainButton
                  mainText="Registrar"
                  onPress={handleSubmit(handleOnSubmit, onInvalidForm)}
                  disabled={isPending}
                />
              </View>
            </View>
          </FormProvider>
        </View>

        <View className="mt-auto pt-4">
          <View className="flex-row items-center justify-center mb-3 w-full">
            <View className="flex-1 h-0.5 bg-black-40" />
            <Text className="font-poppinsRegular mx-2 text-black-49 text-sm">Ó</Text>
            <View className="flex-1 h-0.5 bg-black-40" />
          </View>

          <View className="flex-row justify-center items-center">
            <Text className="font-poppinsMedium text-black-72 text-sm">¿Ya tienes una cuenta? </Text>
            <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
              <Text className="font-poppinsMedium text-brown-300 text-sm">Iniciar sesión</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </Animated.View>
  );
}
