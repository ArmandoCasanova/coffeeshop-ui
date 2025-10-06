import { MainButton } from '@/components/MainButton';
import { router } from 'expo-router';
import React from 'react';
import { View, Text } from 'react-native';

export default function OrdersScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-3xl font-bold text-black">Pantalla Order</Text>
      <MainButton
        mainText="Completar orden"
        onPress={() => router.push('/(mainpages)/order/customize-selected')}
        className="mb-4"
      />
    </View>
  );
}
