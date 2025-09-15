
import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { MainButton } from '@/components/MainButton';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-3xl font-bold text-black mb-8">Pantalla Home</Text>
      <MainButton
        mainText="Ir a Personalización de Pedido"
        onPress={() => router.push('/(mainpages)/order/customize-selected')}
        className="mb-4"
      />
    </View>
  );
}
