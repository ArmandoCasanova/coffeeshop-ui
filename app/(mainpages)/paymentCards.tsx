import { Icon } from "@/constants/images";
import React, { useEffect, useRef } from "react";
import { View, Text, Animated, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function paymentCards() {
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

  const handleAddCardPress = () => {
    console.log("Navegando a la pantalla de agregar tarjeta...");
  };
  return (
    <Animated.ScrollView
      className="flex-1 bg-brown-600 p-6 "
      showsVerticalScrollIndicator={false}
      style={{
        opacity: fadeAnim,
        transform: [{ translateY }],
      }}
    >
      <View className="mt-6 mb-3 pb-2">
        <Text className="font-poppinsBold text-brown-200 text-4xl">
          Administrar
        </Text>
        <Text
          className="font-poppinsBold text-brown-200 text-4xl"
          style={{ lineHeight: 44 }}
        >
          métodos de Pago
        </Text>
      </View>

      <View className="p-6 my-24 items-center justify-center ">
        <Icon.PaymentCard width={200} height={150} />
      </View>
      <Text className="text-brown-100 text-xl font-poppinsSemiBold text-center mb-10">
        No tienes tarjetas guardadas.{"\n"}Agrega una para pagar más rápido.
      </Text>

      <TouchableOpacity
        onPress={handleAddCardPress}
        className="bg-brown-100 w-full py-4 rounded-full shadow-lg"
      >
        <Text className="text-[#2a1a10] text-center font-poppinsExtraBold text-2xl">
          Agregar Tarjeta
        </Text>
      </TouchableOpacity>
    </Animated.ScrollView>
  );
}
