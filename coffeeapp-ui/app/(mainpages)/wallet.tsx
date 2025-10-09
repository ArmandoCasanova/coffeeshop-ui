import { Icon, IMAGES } from "@/constants/images";
import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { View, Text, Animated, TouchableOpacity } from "react-native";
import QRCode from "react-native-qrcode-svg";

type WalletScreenProps = {
  userName?: string;
};

export default function WalletScreen({
  userName = "Rodrigo Vega",
}: WalletScreenProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  return (
    <Animated.ScrollView
      className="flex-1 bg-cream-100 p-6 mb-20"
      showsVerticalScrollIndicator={false}
      style={{
        opacity: fadeAnim,
        transform: [{ translateY }],
      }}
    >
      <View className="flex-row mt-6 mb-3 items-center justify-between p-1">
        <View>
          <Text className="font-poppinsMedium text-2xl">{userName} 💵</Text>
          <Text className="font-poppinsMedium text-m">
            Compra con tu saldo disponible
          </Text>
        </View>

        <View className="p-2 rounded-full">
          <TouchableOpacity
            className="rounded-xl p-2"
            onPress={() => router.push("/(mainpages)/home")}
          >
            <Icon.NotificatioIcon width={30} height={30} fill="#9C6C44" />
          </TouchableOpacity>
        </View>
      </View>

      <View className="bg-[#5d3a24] p-6 rounded-2xl mb-4 ">
        <Text className="text-white text-lg font-poppinsMedium mb-2">
          Puntos Acumulados
        </Text>
        <View className="flex-row items-center ">
          <Text className="text-white text-5xl font-poppinsBold mr-2">193</Text>
        </View>
        <Text className="text-gray-200 text-lg font-poppinsItalic mb-4">
          Puntos
        </Text>
        <View className="w-full bg-[#3e2718] rounded-full h-2 mb-1">
          <View
            className="bg-brown-200 h-2 rounded-full"
            style={{ width: "75%" }}
          ></View>
        </View>
        <Text className="text-gray-300 text-xs font-poppinsLight">
          Faltan 57 puntos para una recompensa
        </Text>
      </View>

      <View className="bg-[#f5f0e8] p-6 rounded-2xl items-center shadow-lg  mb-20">
        <Text className="text-brown-600 text-2xl font-poppinsMedium ">
          Pagar en Tienda
        </Text>
        <View className="p-11  justify-center items-center mb-4 ">
          <View className="bg-brown-100 p-4 rounded-2xl ">
          <QRCode
            value="https://www.google.com.mx/"
            size={185}
            color="#9C6C44"
            backgroundColor="transparent"
            logo={IMAGES.Logo}
            logoSize={40}
            logoBackgroundColor="transparent"
          />
          </View>
        </View>

        <TouchableOpacity className="w-fit border-brown-300 border-2 py-3 px-8 rounded-3xl mb-3">
          <Text className="text-brown-800 text-center font-poppinsBold text-lg">
            Escanear QR para pagar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/(mainpages)/paymentCards")}
        >
          <Text className="text-amber-900 font-semibold">
            → Administrar métodos de pago
          </Text>
        </TouchableOpacity>
      </View>
    </Animated.ScrollView>
  );
}
