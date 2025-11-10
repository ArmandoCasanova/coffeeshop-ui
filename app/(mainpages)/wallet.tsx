import { MultipleSelectionTabs } from "@/components/MultipleSelectionTabs";
import { CardsView, QRView } from "@/components/Wallet";
import { Icon } from "@/constants/images";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useQueryClient } from "@tanstack/react-query";
import { View, Text, Animated, TouchableOpacity } from "react-native";

export default function WalletScreen() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [option, setOption] = useState("qr");
  const params = useLocalSearchParams();
  const paramOption = (params as any)?.option as string | undefined;
  const paymentOptions = [
    { label: "Mi Qr ", value: "qr" },
    { label: "Mis Tarjetas", value: "cards" },
  ];

  const handlePaymentSelection = (value: string) => {
    setOption(value);
  };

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
  }, [fadeAnim, translateY]);

  useFocusEffect(
    useCallback(() => {
      if (user?.userId) {
        queryClient.invalidateQueries({
          queryKey: ["user-points", user.userId],
        });
      }
      if (paramOption) {
        setOption(paramOption);
      }
    }, [user?.userId, queryClient, paramOption])
  );

  const displayName = user ? `${user.name} ${user.lastName}` : "Usuario";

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
          <Text className="font-poppinsMedium text-2xl">{displayName}</Text>
          <Text className="font-poppinsMedium text-m">
            Compra con tu saldo disponible
          </Text>
        </View>
        <View className="p-2 rounded-full">
          <TouchableOpacity
            className="rounded-xl p-2"
            onPress={() => router.push("/(mainpages)/notifications")}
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
            value={option}
          />
        </View>
        {option === "qr" ? <QRView /> : <CardsView />}
      </View>
    </Animated.View>
  );
}
