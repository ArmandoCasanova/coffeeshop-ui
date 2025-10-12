import { MultipleSelectionTabs } from "@/components/MultipleSelectionTabs";
import { CardsView, QRView } from "@/components/Wallet";
import { Icon, IMAGES } from "@/constants/images";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import QRCodeStyled from "react-native-qrcode-styled";

type WalletScreenProps = {
  userName?: string;
};

export default function WalletScreen({
  userName = "Rodrigo Vega",
}: WalletScreenProps) {
  const [isModalActive, setIsModalActive] = useState(false);
  const [option, setOption] = useState("qr");
  const paymentOptions = [
    { label: "Mi Qr ", value: "qr" },
    { label: "Mis Tarjetas", value: "cards" },
  ];
  const handlePaymentSelection = (value: string) => {
    setOption(value);
    console.log("Selected payment option:", value);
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

      <View className="bg-white rounded-3xl h-[90%] ">
        <View>
          <MultipleSelectionTabs
            options={paymentOptions}
            onSelectionChange={handlePaymentSelection}
          />
        </View>
        {option === "qr" ? (<QRView />) : (<CardsView />)}
      </View>

      <Modal
        visible={isModalActive}
        backdropColor={"transparent"}
        animationType="fade"
        onRequestClose={() => setIsModalActive(false)}
      >
        <TouchableWithoutFeedback onPress={() => setIsModalActive(false)}>
          <View className="flex-1 justify-center items-center bg-opacity-50">
            <TouchableWithoutFeedback>
              <View className="p-5 justify-center items-center">
                <View className="bg-brown-100 p-4 rounded-2xl">
                  <QRCodeStyled
                    data={"https://www.google.com.mx/"}
                    size={275}
                    style={{ backgroundColor: "transparent" }}
                    padding={0}
                    pieceBorderRadius={3}
                    isPiecesGlued={true}
                    color={"#5E483C"}
                    logo={{
                      href: IMAGES.Logo,
                      height: 50,
                      width: 50,
                    }}
                  />
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </Animated.ScrollView>
  );
}
