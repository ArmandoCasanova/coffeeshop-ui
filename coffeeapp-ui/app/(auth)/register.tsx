import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Image, Dimensions, TextInput, RefreshControl } from 'react-native';
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Aquí puedes recargar datos o limpiar campos si lo deseas
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
import { useRouter } from 'expo-router';
import TextField from '../../components/TextField/TextField';
import MainButton from '../../components/MainButton/MainButton';

// Quitar el header superior de la navegación si existe
// Si usas expo-router, puedes exportar una opción para ocultar el header
export const unstable_settings = { initialRouteName: 'register' };

export const options = {
  headerShown: false,
};

export default function Register() {
  const router = useRouter();
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [dd, setDd] = useState('');
  const [mm, setMm] = useState('');
  const [yy, setYy] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-[#F7F8FA]"
    >
      {/* Imagen de granos igual que en login */}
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
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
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
          {/* Bloque de campos debajo del título/subtítulo */}
          {(() => {
            const baseW = 414.13;
            const baseH = 896;
            const px = (val: number) => SCREEN_WIDTH * (val / baseW);
            const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
            // Altura del bloque de título/subtítulo
            const top = py(150) + px(30) + py(1) + px(19) + py(20);
            return (
              <View style={{ marginTop: top }}>
                <View style={{ marginBottom: -20 }}>
                  <TextField label="" value={nombre} onChangeText={setNombre} placeholder="Nombre" />
                </View>
                <View style={{ marginBottom: 0 }}>
                  <TextField label="" value={apellido} onChangeText={setApellido} placeholder="Apellido" />
                </View>
                <View style={{ marginBottom: 0 }}>
                  <View className="bg-white rounded-xl flex-row items-center px-4 py-2" style={{ minHeight: 48 }}>
                    <Text style={{ color: '#A8A8A8', fontFamily: 'Poppins-Regular', fontSize: 13, flex: 1 }}>
                      Fecha de nacimiento
                    </Text>
                    <TextInput
                      value={dd}
                      onChangeText={setDd}
                      placeholder="dd"
                      placeholderTextColor="#A8A8A8"
                      keyboardType="numeric"
                      maxLength={2}
                      style={{ width: 28, textAlign: 'center', color: dd ? '#000' : '#A8A8A8', backgroundColor: 'transparent', marginLeft: 8 }}
                    />
                    <Text style={{ color: '#A8A8A8', marginHorizontal: 2 }}>/</Text>
                    <TextInput
                      value={mm}
                      onChangeText={setMm}
                      placeholder="mm"
                      placeholderTextColor="#A8A8A8"
                      keyboardType="numeric"
                      maxLength={2}
                      style={{ width: 28, textAlign: 'center', color: mm ? '#000' : '#A8A8A8', backgroundColor: 'transparent' }}
                    />
                    <Text style={{ color: '#A8A8A8', marginHorizontal: 2 }}>/</Text>
                    <TextInput
                      value={yy}
                      onChangeText={setYy}
                      placeholder="yy"
                      placeholderTextColor="#A8A8A8"
                      keyboardType="numeric"
                      maxLength={4}
                      style={{ width: 48, textAlign: 'center', color: yy ? '#000' : '#A8A8A8', backgroundColor: 'transparent' }}
                    />
                  </View>
                </View>
                <View style={{ marginBottom: -20 }}>
                  <TextField label="" value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
                </View>
                <View style={{ marginBottom: -20 }}>
                  <TextField label="" value={password} onChangeText={setPassword} placeholder="Contraseña" secureTextEntry />
                </View>
                <View style={{ marginBottom: -20 }}>
                  <TextField label="" value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Confirmar contraseña" secureTextEntry />
                </View>
              </View>
            );
          })()}
        </View>

        {/* Botón Registrar y grupos inferiores fijos igual que login */}
        {(() => {
          const baseW = 414.13;
          const baseH = 896;
          const px = (val: number) => SCREEN_WIDTH * (val / baseW);
          const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
          return (
            <>
              {/* Botón Registrar */}
              <View style={{ position: 'absolute', left: px(33), bottom: py(134), width: px(349.3), zIndex: 3 }}>
                <MainButton mainText="Registrar" onPress={() => {}} />
              </View>
              {/* Grupos inferiores */}
              <View style={{ position: 'absolute', left: 0, bottom: py(40), width: px(414.13), alignItems: 'center', zIndex: 3 }}>
                {/* Group 48095505: Separador Ó */}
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
                {/* Group 48095506: ¿Ya tienes una cuenta? Iniciar sesión */}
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
