import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Image, Animated } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useForm } from 'react-hook-form';
import { useRouter } from 'expo-router';
import { InputField } from '../../components/InputField';
import { MainButton } from '../../components/MainButton';
import { useSingUpMutation } from '@/hooks/auth/useSignUpMutation';
import { getKeyboardSettings } from '@/utils/keyboardUtils';

export const unstable_settings = { initialRouteName: 'register' };

export const options = {
  headerShown: false,
};

type RegisterFormData = {
  nombre: string;
  apellido: string;
  dd: string;
  mm: string;
  yy: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function Register() {
  const router = useRouter();
  const { control, handleSubmit, watch, setError } = useForm<RegisterFormData>({
    defaultValues: {
      nombre: '',
      apellido: '',
      dd: '',
      mm: '',
      yy: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  });

  const { mutate: signUp, isPending } = useSingUpMutation(setError as any);

  const [passwordError, setPasswordError] = useState('');
  const [fieldsError, setFieldsError] = useState('');
  const password = watch('password');
  const confirmPassword = watch('confirmPassword');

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

  useEffect(() => {
    if (confirmPassword && password !== confirmPassword) {
      setPasswordError('Las contraseñas no coinciden');
    } else {
      setPasswordError('');
    }
  }, [password, confirmPassword]);

  const onSubmit = (data: RegisterFormData) => {
    setFieldsError('');
    setPasswordError('');
    if (!data.nombre || !data.apellido || !data.dd || !data.mm || !data.yy || !data.email || !data.password || !data.confirmPassword) {
      setFieldsError('Todos los campos son requeridos');
      return;
    }

    if (data.nombre.trim().length < 4) {
      setFieldsError('El nombre debe tener al menos 4 letras');
      return;
    }
    if (data.apellido.trim().length < 4) {
      setFieldsError('El apellido debe tener al menos 4 letras');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      setFieldsError('El correo electrónico no es válido');
      return;
    }
    if (data.password.length < 8) {
      setFieldsError('La contraseña debe tener al menos 8 caracteres');
      return;
    }

    if (data.password !== data.confirmPassword) {
      setPasswordError('Las contraseñas no coinciden');
      return;
    }

    const birthDate = `${data.yy}-${data.mm.padStart(2, '0')}-${data.dd.padStart(2, '0')}`;

    signUp({
      name: data.nombre,
      lastName: data.apellido,
      birthDate: birthDate,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword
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

          <View>
            <View className="mb-2">
              <InputField label="" name="nombre" placeholder="Nombre" control={control} required={true} isPassword={false} />
            </View>

            <View className="mb-2">
              <InputField label="" name="apellido" placeholder="Apellido" control={control} required={true} isPassword={false} />
            </View>

            <View className="mb-7">
              <View className="bg-white flex-row items-center px-4 rounded-xl" style={{ height: 48 }}>
                <Text className="font-poppinsRegular text-sm text-gray-500 flex-1">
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
                        width: '100%',
                        height: '100%',
                        textAlign: 'center',
                        textAlignVertical: 'center',
                        color: '#000',
                        backgroundColor: 'transparent',
                        fontSize: 12,
                        paddingVertical: 0,
                        paddingHorizontal: 0,
                        borderWidth: 0,
                        includeFontPadding: false,
                        lineHeight: 20,
                        transform: [{ translateY: -12 }]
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
                        width: '100%',
                        height: '100%',
                        textAlign: 'center',
                        textAlignVertical: 'center',
                        color: '#000',
                        backgroundColor: 'transparent',
                        fontSize: 12,
                        paddingVertical: 0,
                        paddingHorizontal: 0,
                        borderWidth: 0,
                        includeFontPadding: false,
                        lineHeight: 20,
                        transform: [{ translateY: -12 }]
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
                        width: '100%',
                        height: '100%',
                        textAlign: 'center',
                        textAlignVertical: 'center',
                        color: '#000',
                        backgroundColor: 'transparent',
                        fontSize: 12,
                        paddingVertical: 0,
                        paddingHorizontal: 0,
                        borderWidth: 0,
                        includeFontPadding: false,
                        lineHeight: 20,
                        transform: [{ translateY: -12 }]
                      }}
                      placeholderTextColor="rgba(0,0,0,0.4)"
                    />
                  </View>
                </View>
              </View>
            </View>


            <View className="mb-2">
              <InputField label="" name="email" placeholder="Email" control={control} required={true} isPassword={false} />
            </View>

            <View className="mb-2">
              <InputField label="" name="password" placeholder="Contraseña" control={control} required={true} isPassword={true} />
            </View>

            <View className="mb-2">
              <InputField label="" name="confirmPassword" placeholder="Confirmar contraseña" control={control} required={true} isPassword={true} />
            </View>

            {fieldsError && (
              <View className="mb-2">
                <Text className="font-poppinsRegular text-red-500 text-sm">{fieldsError}</Text>
              </View>
            )}

            {passwordError && (
              <View className="mb-2">
                <Text className="font-poppinsRegular text-red-500 text-sm">{passwordError}</Text>
              </View>
            )}

            <View className="mb-6 mt-2">
              <MainButton mainText="Registrar" onPress={handleSubmit(onSubmit)} disabled={isPending} />
            </View>
          </View>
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
