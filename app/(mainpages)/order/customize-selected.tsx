
import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from '@/components/BackButton/BackButton';

export default function OrderCustomizeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView className="flex-1 bg-cream-200" edges={['top', 'left', 'right']}>
        <View style={{ position: 'absolute', top: insets.top + 8, left: 16, zIndex: 100 }} pointerEvents="box-none">
          <BackButton onPress={() => router.back()} color="white" />
        </View>
        <View className="flex-1 justify-center items-center">
          <Text className="text-2xl font-bold text-black">Personalización de Pedido</Text>
        </View>
    </SafeAreaView>
  );
}
