import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Image, Animated } from 'react-native';
import { useForm } from 'react-hook-form';
import { useRouter } from 'expo-router';
import { InputField } from '../../components/InputField';
import { MainButton } from '../../components/MainButton';

export const unstable_settings = { initialRouteName: 'register' };

export const options = {
  headerShown: false,
};

export default function Register() {
  const router = useRouter();
  const { control, handleSubmit, setValue } = useForm({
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

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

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
  }, []);
  
  const onSubmit = (data: any) => {
    console.log('Register data:', data);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-loginbg"
    >
      <Animated.ScrollView
        className="flex-1 p-6"
        contentContainerStyle={{ 
          flexGrow: 1,
          paddingBottom: 40 
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={{
          opacity: fadeAnim,
          transform: [{ translateY }]
        }}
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
              <InputField 
                name="nombre" 
                label="" 
                placeholder="Nombre" 
                control={control} 
                required={true} 
                isPassword={false}
              />
            </View>

            <View className="mb-2">
              <InputField 
                name="apellido" 
                label="" 
                placeholder="Apellido" 
                control={control} 
                required={true} 
                isPassword={false}
              />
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
                      placeholder="yy"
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
              <InputField 
                name="email" 
                label="" 
                placeholder="Email" 
                control={control} 
                required={true} 
                isPassword={false}
              />
            </View>

            <View className="mb-2">
              <InputField 
                name="password" 
                label="" 
                placeholder="Contraseña" 
                control={control} 
                required={true} 
                isPassword={true}
              />
            </View>

            <View className="mb-4">
              <InputField 
                name="confirmPassword" 
                label="" 
                placeholder="Confirmar contraseña" 
                control={control} 
                required={true} 
                isPassword={true}
              />
            </View>

            <View className="mb-6">
              <MainButton mainText="Registrar" onPress={handleSubmit(onSubmit)} />
            </View>
          </View>
        </View>

        <View className="mt-auto pt-4">
          <View className="flex-row items-center justify-center mb-3 w-full">
            <View className="flex-1 h-0.5 bg-black-40" />
            <Text className="font-poppinsRegular mx-2 text-black-49 text-sm">
              Ó
            </Text>
            <View className="flex-1 h-0.5 bg-black-40" />
          </View>

          <View className="flex-row justify-center items-center">
            <Text className="font-poppinsMedium text-black-72 text-sm">
              ¿Ya tienes una cuenta? 
            </Text>
            <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
              <Text className="font-poppinsMedium text-brown-300 text-sm">
                Iniciar sesión
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.ScrollView>
    </KeyboardAvoidingView>
  );
}