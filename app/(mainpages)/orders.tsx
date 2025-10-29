import React, { useEffect, useRef } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  Animated,
  ScrollView,
} from "react-native";
import { MainButton } from "@/components/MainButton";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { MainPagesHeader } from "@/components/MainPagesHeader";
import { CartItem } from "@/components/CartItem";
import { IMAGES } from "@/constants/images";
import { PreviousOrder } from "@/components/PreviousOrder";

export default function OrdersScreen() {
  const [cartItems, setCartItems] = React.useState([
    {
      id: 1,
      name: "Cappuchino",
      specifications: "Sin especificaciones",
      price: 50.1,
      image: IMAGES.COFFEE_PRODUCT,
      quantity: 2,
    },
    {
      id: 2,
      name: "Cappuchino",
      specifications: "Sin especificaciones",
      price: 50.1,
      image: IMAGES.COFFEE_PRODUCT,
      quantity: 2,
    },
    {
      id: 3,
      name: "Cappuchino",
      specifications: "Sin especificaciones",
      price: 50.1,
      image: IMAGES.COFFEE_PRODUCT,
      quantity: 2,
    },
  ]);

  const [previousOrders, setPreviousOrders] = React.useState([
    {
      id: 1,
      date: "08/10/25",
      itemCount: 4,
      total: 150.0,
      paymentMethod: "Pago con QR",
    },
    {
      id: 2,
      date: "05/10/25",
      itemCount: 2,
      total: 75.5,
      paymentMethod: "Tarjeta",
    },
    {
      id: 3,
      date: "01/10/25",
      itemCount: 8,
      total: 320.0,
      paymentMethod: "Efectivo",
    },
  ]);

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

  const handleQuantityChange = (id: number, quantity: number) => {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemove = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-cream-100"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView className="flex-1">
        <View className="pt-4">
          <MainPagesHeader title={"Órdenes"} showBackButton={false} />
        </View>

        <Animated.ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: 80,
            paddingTop: 10,
          }}
          keyboardShouldPersistTaps="handled"
          className="flex-1 mt-4 mb-8 mx-4"
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
          style={{
            opacity: fadeAnim,
            transform: [{ translateY }],
          }}
        >
          <View className="items-center mb-6 px-4 bg-white py-1 mx-2 rounded-2xl">
            <Text className="text-brown-800 font-poppins text-lg mb-2">
              Tienes un carrito activo, continua
            </Text>
            <Text className="text-brown-800 font-poppins text-lg mb-2">
              para completar tu orden
            </Text>
          </View>

          <View className="bg-cream-200 rounded-3xl mb-8">
            <View style={{ width: "100%", paddingHorizontal: 20, marginTop: 12 }}>
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onQuantityChange={(q) => handleQuantityChange(item.id, q)}
                  onRemove={() => handleRemove(item.id)}
                />
              ))}
            </View>
          </View>

          <View>
            <MainButton
              mainText="Completar orden"
              onPress={() =>
                router.push("/(mainpages)/order/complete-order")
              }
            />
          </View>

          <View>
            <Text className="text-brown-800 font-poppinsBold text-2xl mt-6 mb-6">
              Ordenes anteriores
            </Text>
          </View>

          {previousOrders.map((order) => (
            <PreviousOrder
              key={order.id}
              id={order.id}
              date={order.date}
              itemCount={order.itemCount}
              total={order.total}
              paymentMethod={order.paymentMethod}
            />
          ))}
        </Animated.ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}