import {
  View,
  Text,
  Image,
  useWindowDimensions,
  Pressable,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { MainButton } from "@/components/MainButton";
import { SafeAreaView } from "react-native-safe-area-context";
import { IMAGES } from "@/constants/images";
import { TipScroll } from "@/components/TipsScroll";

export default function WelcomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  return (
    <SafeAreaView className="flex-1 bg-[#F4F5F0]" edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "space-around",
          alignItems: "center",
          paddingVertical: 16,
        }}
      >
        <Image
          source={IMAGES.Logo}
          style={{ height: height * 0.12, aspectRatio: 1 }}
          resizeMode="contain"
        />
        <Image
          source={IMAGES.WelcomeImage}
          style={{ width: width, height: height * 0.39 }}
          resizeMode="contain"
        />
        <View className="items-center justify-center w-full px-4">
          <Text 
            className="text-brown-200 font-poppinsBold text-center"
            style={{ fontSize: Math.min(width * 0.09, 36) }}
          >
            Buen café
          </Text>
          <Text 
            className="text-black font-poppinsBold mt-1 text-center"
            style={{ fontSize: Math.min(width * 0.11, 48) }}
          >
            Buen humor
          </Text>
        </View>

        <TipScroll />

        <MainButton
          testID="btn-registrarme"
          mainText="Registrarme"
          onPress={() => router.push("/(auth)/sign-up")}
          className="mb-2 "
        />
        <View className="flex-row items-center ">
          <Text className="font-poppinsRegular text-gray-600 ">
            ¿Ya tienes una cuenta?
          </Text>
          <Pressable
            className="px-2 "
            onPress={() => router.replace("/(auth)/login")}
          >
            <Text className="font-poppinsBold text-brown-300">
              Inicia sesión
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
