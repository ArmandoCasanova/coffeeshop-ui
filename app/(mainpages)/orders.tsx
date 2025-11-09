import React, { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  Animated,
  ActivityIndicator,
} from "react-native";
import { MainButton } from "@/components/MainButton";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { MainPagesHeader } from "@/components/MainPagesHeader";
import { CartItem } from "@/components/CartItem";
import { PreviousOrder } from "@/components/PreviousOrder";
import { PendingOrderModal } from "@/components/PendingOrderModal";
import { useCart } from "@/context/CartContext";
import { useGetMyOrders } from "@/hooks/orders/useGetMyOrders";
import { IMAGES } from "@/constants/images";
import { ORDER_SERVICE } from "@/services/orderService";
import { OrderResponse } from "@/models/Order";
import { useQueryClient } from "@tanstack/react-query";
import { useSnackbar } from "@/hooks/useSnackbar";

export default function OrdersScreen() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  const { data: ordersData, isLoading, error } = useGetMyOrders(1, 10);
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const [showPendingModal, setShowPendingModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderResponse | null>(null);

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

  const allOrders = ordersData?.orders || [];
  const pendingOrders = allOrders.filter(order => order.status === 'pending');
  const completedOrders = allOrders.filter(order => order.status !== 'pending');
  const ordersError = error !== null;

  const handleQuantityChange = (index: number, quantity: number) => {
    updateQuantity(index, quantity);
  };

  const handleRemove = (index: number) => {
    removeFromCart(index);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });
  };

  const getPaymentMethodLabel = (paymentType: string) => {
    switch (paymentType) {
      case "cash":
        return "Efectivo";
      case "card":
        return "Tarjeta";
      case "points":
        return "Puntos";
      default:
        return paymentType;
    }
  };

  const handlePendingOrderPress = (order: OrderResponse) => {
    setSelectedOrder(order);
    setShowPendingModal(true);
  };

  const handlePayWithQR = async () => {
    if (!selectedOrder) return;

    try {
      await ORDER_SERVICE.updateOrderPaymentType(selectedOrder.orderId, 'cash');
      
      queryClient.invalidateQueries({ queryKey: ['my-orders'] });
      
      setShowPendingModal(false);
      showSnackbar({
        message: "Método de pago actualizado a Efectivo. Muestra el código QR en caja para completar tu pago",
        type: "success",
        duration: 4000,
      });
    } catch {
      showSnackbar({
        message: "No se pudo actualizar el método de pago",
        type: "error",
        duration: 3000,
      });
    }
  };

  const handlePayOnline = async () => {
    if (!selectedOrder) return;

    try {
      await ORDER_SERVICE.updateOrderPaymentType(selectedOrder.orderId, 'card');
    
      queryClient.invalidateQueries({ queryKey: ['my-orders'] });
      
      setShowPendingModal(false);
      showSnackbar({
        message: "Método de pago actualizado a Tarjeta.",
        type: "success",
        duration: 2000,
      });
      
      setTimeout(() => {
        router.push(`/(mainpages)/order/payment?orderId=${selectedOrder.orderId}&total=${selectedOrder.totalAmount}`);
      }, 500);
    } catch {
      showSnackbar({
        message: "No se pudo actualizar el método de pago",
        type: "error",
        duration: 3000,
      });
    }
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
          {cartItems.length > 0 && (
            <>
              <View className="items-center mb-6 px-4 bg-white py-1 mx-2 rounded-2xl">
                <Text className="text-brown-800 font-poppins text-lg mb-2">
                  Tienes un carrito activo, continua para
                </Text>
                <Text className="text-brown-800 font-poppins text-lg mb-2">
                  completar tu orden
                </Text>
              </View>

              <View className="bg-cream-200 rounded-3xl mb-8">
            <View style={{ width: "100%", paddingHorizontal: 20, marginTop: 12 }}>
              {cartItems.map((item, index) => {
                const customizationText = item.customizations
                  .map((c) => `${c.group_name}: ${c.option_name}`)
                  .join(", ");
                const specifications = item.details
                  ? `${customizationText}. Detalles: ${item.details}`
                  : customizationText || "Sin especificaciones";

                return (
                  <CartItem
                    key={index}
                    item={{
                      name: item.product_name,
                      specifications,
                      price: item.price_at_purchase,
                      image: item.product_image ? { uri: item.product_image } : IMAGES.NO_IMAGE,
                      quantity: item.quantity,
                    }}
                    onQuantityChange={(q) => handleQuantityChange(index, q)}
                    onRemove={() => handleRemove(index)}
                  />
                );
              })}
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
            </>
          )}

          {isLoading ? (
            <View className="py-8">
              <ActivityIndicator size="large" color="#8B4513" />
            </View>
          ) : ordersError ? (
            <View className="bg-white rounded-2xl p-6">
              <Text className="text-brown-800 font-poppinsBold text-center mb-2">
                No se pudieron cargar las órdenes
              </Text>
              <Text className="text-brown-600 font-poppinsMedium text-center">
                Inicia sesión para ver tu historial de órdenes
              </Text>
            </View>
          ) : (
            <>
              {pendingOrders.length > 0 && (
                <View className="mb-6">
                  <Text className=" text-brown-800 font-poppinsBold text-2xl mt-6 mb-6">
                    Órdenes pendientes
                  </Text>
                  {pendingOrders.map((order) => (
                    <PreviousOrder
                      key={order.orderId}
                      id={order.orderId}
                      date={formatDate(order.orderDate)}
                      itemCount={order.itemsSummaryJson.length}
                      total={order.totalAmount}
                      paymentMethod={getPaymentMethodLabel(order.paymentType)}
                      status={order.status}
                      isPending={true}
                      onPress={() => handlePendingOrderPress(order)}
                    />
                  ))}
                </View>
              )}

              <View>
                <Text className="text-brown-800 font-poppinsBold text-2xl mt-6 mb-6">
                  Órdenes anteriores
                </Text>
              </View>

              {completedOrders.length > 0 ? (
                completedOrders.map((order) => (
                  <PreviousOrder
                    key={order.orderId}
                    id={order.orderId}
                    date={formatDate(order.orderDate)}
                    itemCount={order.itemsSummaryJson.length}
                    total={order.totalAmount}
                    paymentMethod={getPaymentMethodLabel(order.paymentType)}
                    status={order.status}
                    isPending={false}
                  />
                ))
              ) : (
                <View className="bg-white rounded-2xl p-6">
                  <Text className="text-brown-600 font-poppinsMedium text-center">
                    No tienes órdenes anteriores
                  </Text>
                </View>
              )}
            </>
          )}
        </Animated.ScrollView>

        <PendingOrderModal
          visible={showPendingModal}
          onClose={() => setShowPendingModal(false)}
          onPayWithQR={handlePayWithQR}
          onPayOnline={handlePayOnline}
          orderTotal={selectedOrder?.totalAmount || 0}
          orderDate={selectedOrder ? formatDate(selectedOrder.orderDate) : ""}
          itemCount={selectedOrder?.itemsSummaryJson.length || 0}
        />
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}