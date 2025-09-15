import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { MainButton } from "@/components/MainButton";

export default function WelcomeScreen() {
  const router = useRouter();
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-4xl font-bold mb-4 text-black">Welcome!</Text>
      <Text className="text-lg text-gray-500 mb-8">Pantalla welcome</Text>
      <MainButton
        mainText="Ir a Personalización de Pedido"
        onPress={() => router.push('/(mainpages)/home')}
        className="mb-4"
      />
    </View>
  );
}
