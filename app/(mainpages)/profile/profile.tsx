
import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from '@/components/BackButton/BackButton';

export default function ProfileSettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'left', 'right']}>
      <View style={{ position: 'absolute', top: insets.top + 8, left: 16, zIndex: 100 }} pointerEvents="box-none">
          <BackButton onPress={() => router.replace('/home')} />
        </View>
      <View className="flex-1 justify-center items-center">
        <Text className="text-2xl font-bold text-black">Ajustes de Perfil</Text>
      </View>
    </SafeAreaView>
  );
}
