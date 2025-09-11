import React from 'react';
import { View, Text } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-4xl font-bold mb-4 text-black">Welcome!</Text>
      <Text className="text-lg text-gray-500">Pantalla welcome</Text>
    </View>
  );
}
