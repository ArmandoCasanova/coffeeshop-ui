import React from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Image, useWindowDimensions } from 'react-native';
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
  const { width, height } = useWindowDimensions();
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
  
  const onSubmit = (data: any) => {
    console.log('Register data:', data);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-loginbg"
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ 
          paddingBottom: 40 
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View 
          className="relative"
          style={{ 
            height: height * 0.28,
            paddingLeft: width * 0.32,
            paddingRight: width * 0.1
          }}
        >
          <Image
            source={require('../../assets/images/granos.png')}
            style={{ 
              width: width * 0.68, 
              height: height * 0.31 
            }}
            resizeMode="contain"
          />
        </View>

        <View className="px-8">
          <Text className="font-poppinsBold text-2xl text-black mb-1">
            Registro
          </Text>
          <Text 
            className="font-poppinsRegular text-black mb-5"
            style={{ fontSize: width * 0.032, maxWidth: width * 0.71 }}
          >
            Lorem ipsum is simply dummy text of the printing and typesetting industry.
          </Text>

          <View style={{ width: width * 0.84 }}>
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

            <View className="mb-2.5">
              <InputField 
                name="apellido" 
                label="" 
                placeholder="Apellido" 
                control={control} 
                required={true} 
                isPassword={false}
              />
            </View>

            <View className="mb-7" style={{ width: width * 0.84 }}>
              <View
                className="bg-white flex-row items-center px-4"
                style={{ 
                  height: width * 0.115,
                  borderRadius: width * 0.028
                }}
              >
                <Text 
                  className="font-poppinsRegular"
                  style={{ 
                    fontSize: width * 0.032,
                    width: width * 0.35,
                    lineHeight: width * 0.07,
                    color: '#A8A8A8',

                  }}
                >
                  Fecha de nacimiento
                </Text>
                
                <View className="flex-row items-center ml-auto">
                  <View 
                    className="bg-gray-input items-center justify-center"
                    style={{ 
                      width: width * 0.1,
                      height: width * 0.1,
                      borderRadius: width * 0.028
                    }}
                  >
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
                        fontSize: width * 0.032,
                        paddingVertical: 0, 
                        paddingHorizontal: 0, 
                        borderWidth: 0,
                        includeFontPadding: false,
                        transform: [{ translateY: 8 }]
                      }}
                      placeholderTextColor="rgba(0,0,0,0.4)"
                    />
                  </View>
                  
                  <View 
                    className="bg-gray-input items-center justify-center ml-2"
                    style={{ 
                      width: width * 0.1,
                      height: width * 0.1,
                      borderRadius: width * 0.028
                    }}
                  >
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
                        fontSize: width * 0.032,
                        paddingVertical: 0, 
                        paddingHorizontal: 0, 
                        borderWidth: 0,
                        includeFontPadding: false,
                        transform: [{ translateY: 8 }]
                      }}
                      placeholderTextColor="rgba(0,0,0,0.4)"
                    />
                  </View>
                  
                  <View 
                    className="bg-gray-input items-center justify-center ml-2"
                    style={{ 
                      width: width * 0.11,
                      height: width * 0.1,
                      borderRadius: width * 0.028
                    }}
                  >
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
                        fontSize: width * 0.032,
                        paddingVertical: 0, 
                        paddingHorizontal: 0, 
                        borderWidth: 0,
                        includeFontPadding: false,
                        transform: [{ translateY: 8 }]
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

            <View className="mb-16">
              <MainButton mainText="Registrar" onPress={handleSubmit(onSubmit)} />
            </View>

            <View className="items-center">
              <View className="flex-row items-center justify-center mb-2" style={{ width: width * 0.79 }}>
                <View className="flex-1 h-0.5 bg-black-40" />
                <Text className="font-poppinsRegular mx-2 text-black-49" style={{ fontSize: width * 0.04 }}>
                  Ó
                </Text>
                <View className="flex-1 h-0.5 bg-black-40" />
              </View>

              <View className="flex-row justify-center items-center">
                <Text 
                  className="font-poppinsMedium text-black-72"
                  style={{ fontSize: width * 0.035 }}
                >
                  ¿Ya tienes una cuenta? 
                </Text>
                <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
                  <Text 
                    className="font-poppinsMedium text-brown-300"
                    style={{ fontSize: width * 0.035 }}
                  >
                    Iniciar sesión
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}