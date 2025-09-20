import React from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Image, Dimensions } from 'react-native';
import { useForm } from 'react-hook-form';
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
import { useRouter } from 'expo-router';
import { InputField } from '../../components/InputField';
import MainButton from '../../components/MainButton/MainButton';
import TextField from '../../components/TextField/TextField';

 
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
  const onSubmit = (data: any) => {
    // Aquí va la lógica de registro
    console.log('Register data:', data);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-[#F7F8FA]"
    >
      
      {(() => {
        const baseW = 414.13;
        const baseH = 896;
        const px = (val: number) => SCREEN_WIDTH * (val / baseW);
        const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
        const imgWidth = px(280);
        const imgHeight = px(280);
        const top = py(0);
        const left = (SCREEN_WIDTH - imgWidth + px(134)) / 2;
        return (
          <View style={{ position: "absolute", top, left, zIndex: 1, width: imgWidth, height: imgHeight }}>
            <Image
              source={require('../../assets/images/granos.png')}
              style={{ width: imgWidth, height: imgHeight }}
              resizeMode="contain"
            />
          </View>
        );
      })()}
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        bounces={false}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-8 pt-24 pb-4">
          {/* Título y subtítulo */}
          {(() => {
            const baseW = 414.13;
            const baseH = 896;
            const px = (val: number) => SCREEN_WIDTH * (val / baseW);
            const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
            return (
              <View style={{
                position: 'absolute',
                top: py(230.32),
                left: px(0),
                width: px(414.13),
                backgroundColor: 'transparent',
                zIndex: 2,
              }}>
                <Text style={{
                  fontFamily: 'Manrope-ExtraBold',
                  fontWeight: '800',
                  fontSize: px(22.25),
                  lineHeight: px(30),
                  color: '#000',
                  marginLeft: px(32.9),
                  marginBottom: py(1),
                }}>
                  Registro
                </Text>
                <Text style={{
                  fontFamily: 'Poppins-Regular',
                  fontWeight: '400',
                  fontSize: px(12.57),
                  lineHeight: px(19),
                  color: '#000',
                  marginLeft: px(32.9),
                  width: px(294.15),
                  marginBottom: py(20),
                }}>
                  Lorem ipsum is simply dummy text of the printing and typesetting industry.
                </Text>
              </View>
            );
          })()}

          {(() => {
            const baseW = 414.13;
            const baseH = 896;
            const px = (val: number) => SCREEN_WIDTH * (val / baseW);
            const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
        
            const top = py(150) + px(30) + py(1) + px(19) + py(20);
            return (
              <View style={{ marginTop: top }}>
                <View style={{ marginBottom: 5 }}>
                  <InputField name="nombre" label="" placeholder="Nombre" control={control} required={true} isPassword={false} />
                </View>
                <View style={{ marginBottom: 5 }}>
                  <InputField name="apellido" label="" placeholder="Apellido" control={control} required={true} isPassword={false} />
                </View>
                <View style={{ marginBottom: 10 }}>
                  <View className="bg-white rounded-xl flex-row items-center px-4 py-1" style={{ minHeight: 40 }}>
                    <Text style={{ color: '#A8A8A8', fontFamily: 'Poppins-Regular', fontSize: 13, flex: 1 }}>
                      Fecha de nacimiento
                    </Text>
                    <InputField
                      name="dd"
                      label=""
                      placeholder="dd"
                      control={control}
                      required={true}
                      isPassword={false}
                      keyboardType="numeric"
                      maxLength={2}
                      inputStyle={{ width: 65, height: 50, textAlign: 'center', color: '#000', backgroundColor: 'transparent', marginLeft: 3, fontSize: 12, paddingVertical: 0, paddingHorizontal: 0, borderWidth: 0 }}
                      placeholderTextColor="#A8A8A8"
                    />
                    <Text style={{ color: '#A8A8A8', marginHorizontal: 0 }}>/</Text>
                    <InputField
                      name="mm"
                      label=""
                      placeholder="mm"
                      control={control}
                      required={true}
                      isPassword={false}
                      keyboardType="numeric"
                      maxLength={2}
                      inputStyle={{ width: 70, height: 50, textAlign: 'center', color: '#000', backgroundColor: 'transparent', fontSize: 12, paddingVertical: 0, paddingHorizontal: 0, borderWidth: -5 }}
                      placeholderTextColor="#A8A8A8"
                    />
                    <Text style={{ color: '#A8A8A8', marginHorizontal: 0 }}>/</Text>
                    <InputField
                      name="yy"
                      label=""
                      placeholder="yy"
                      control={control}
                      required={true}
                      isPassword={false}
                      keyboardType="numeric"
                      maxLength={4}
                      inputStyle={{ width: 60, height: 50, textAlign: 'center', color: '#000', backgroundColor: 'transparent', fontSize: 12, paddingVertical: 0, paddingHorizontal: 0, borderWidth: 0 }}
                      placeholderTextColor="#A8A8A8"
                    />
                  </View>
                </View>
                <View style={{ marginBottom: 5 }}>
                  <InputField name="email" label="" placeholder="Email" control={control} required={true} isPassword={false} />
                </View>
                <View style={{ marginBottom: 5 }}>
                  <InputField name="password" label="" placeholder="Contraseña" control={control} required={true} isPassword={true} />
                </View>
                <View style={{ marginBottom: 5 }}>
                  <InputField name="confirmPassword" label="" placeholder="Confirmar contraseña" control={control} required={true} isPassword={true} />
                </View>
              </View>
            );
          })()}
        </View>

        
        {(() => {
          const baseW = 414.13;
          const baseH = 896;
          const px = (val: number) => SCREEN_WIDTH * (val / baseW);
          const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
          return (
            <>
              
              <View style={{ position: 'absolute', left: px(33), bottom: py(115), width: px(349.3), zIndex: 3 }}>
                <MainButton mainText="Registrar" onPress={handleSubmit(onSubmit)} />
              </View>
              
              <View style={{ position: 'absolute', left: 0, bottom: py(40), width: px(414.13), alignItems: 'center', zIndex: 3 }}>
                
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: px(328.02), height: py(25) }}>
                  <View style={{ width: px(116.11), height: 0, borderTopWidth: 2, borderColor: "#0006" }} />
                  <Text style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: px(16.45),
                    lineHeight: px(25),
                    color: 'rgba(0,0,0,0.49)',
                    marginHorizontal: 8
                  }}>Ó</Text>
                  <View style={{ width: px(131.59), height: 0, borderTopWidth: 2, borderColor: "#0006" }} />
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '100%', height: py(22), marginTop: py(8) }}>
                  <Text style={{
                    fontFamily: 'Poppins-Medium',
                    fontSize: px(14.51),
                    lineHeight: px(22),
                    color: 'rgba(60,60,67,0.72)',
                  }}>¿Ya tienes una cuenta? </Text>
                  <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
                    <Text style={{
                      fontFamily: 'Poppins-Medium',
                      fontSize: px(14.51),
                      lineHeight: px(22),
                      color: '#9C6C44',
                    }}>Iniciar sesión</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </>
          );
        })()}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
