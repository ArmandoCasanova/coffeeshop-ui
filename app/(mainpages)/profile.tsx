
import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { MainButton } from '@/components/MainButton';

export default function ProfileScreen() {
  const router = useRouter();
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-3xl font-bold text-black mb-8">Pantalla Profile</Text>
      <MainButton
        mainText="Ir a Ajustes de Perfil"
        onPress={() => router.push('/(mainpages)/profile/settings')}
        className="mb-4"
      />
    </View>
  );
}
