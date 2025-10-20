import { MultipleSelectionTabs } from "@/components/MultipleSelectionTabs";
import { CardsView, QRView } from "@/components/Wallet";
import { Icon } from "@/constants/images";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  // Ya no necesitamos Modal ni TouchableWithoutFeedback en este archivo
} from "react-native";
// No necesitas importar QRCodeStyled aquí si ya está dentro de QRView

type WalletScreenProps = {
  userName?: string;
};

export default function WalletScreen({
  userName = "Rodrigo Vega",
}: WalletScreenProps) {
  const [option, setOption] = useState("qr");
  const paymentOptions = [
    { label: "Mi Qr ", value: "qr" },
    { label: "Mis Tarjetas", value: "cards" },
  ];

  const handlePaymentSelection = (value: string) => {
    setOption(value);
  };

  // --- La animación de entrada se mantiene igual, no hay que cambiarla ---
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
    <Animated.View
      className="flex-1 bg-cream-100 p-6 mb-24"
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
      <View className="bg-white rounded-3xl flex-1 ">
        <View>
          <MultipleSelectionTabs
            options={paymentOptions}
            onSelectionChange={handlePaymentSelection}
          />
        </View>
        {option === "qr" ? <QRView /> : <CardsView />}
      </View>
    </Animated.View>
  );
}