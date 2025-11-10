import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Modal,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  TextInput,
} from "react-native";
import { CardForm, useStripe } from "@stripe/stripe-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useListPaymentMethods } from "@/hooks/payments/useListPaymentMethods";
import { useSetupIntent } from "@/hooks/payments/useSetupIntent";
import { usePayWithSavedMethod } from "@/hooks/payments/usePayWithSavedMethods";
import { useQueryClient } from "@tanstack/react-query";
import { ORDER_SERVICE } from "@/services/orderService";
import { USERS_SERVICE } from "@/services/users";
import { SafeAreaView } from "react-native-safe-area-context";
import { MainPagesHeader } from "@/components/MainPagesHeader";
import { Icon } from "@/constants/images";
import { useSnackbar } from "@/hooks/useSnackbar";
import { useAuth } from "@/context/AuthProvider";

export default function PaymentScreen() {
  const router = useRouter();
  const stripe = useStripe();
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();
  const { user, updateUser } = useAuth();
  const [userId, setUserId] = useState<string>("");
  const [cardDetails, setCardDetails] = useState<any>(null);
  const [savedPaymentMethods, setSavedPaymentMethods] = useState<any[]>([]);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [cardholderName, setCardholderName] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const listMutation = useListPaymentMethods();
  const setupMutation = useSetupIntent();
  const payMutation = usePayWithSavedMethod();
  const { total, orderId } = useLocalSearchParams();

  useEffect(() => {
    const fetchUserId = async () => {
      const id = (await AsyncStorage.getItem("userId")) || "";
      setUserId(id);
    };
    fetchUserId();
  }, []);

  useEffect(() => {
    if (!userId) return;
    listMutation.mutate(userId, {
      onSuccess: (res) => setSavedPaymentMethods(res.data || []),
    });
  }, [userId]);

  useEffect(() => {
    const checkPaymentStatus = async () => {
      if (!orderId) return;
      try {
        const res = await ORDER_SERVICE.getOrderById(orderId as string);
        if (res.status === "paid") {
          showSnackbar({
            type: "warning",
            message: "Esta orden ya fue pagada previamente.",
          });
          router.replace("/(mainpages)/orders");
        }
      } catch {}
    };
    checkPaymentStatus();
  }, [orderId]);

  const handleSaveCard = async () => {
    if (!cardDetails?.complete) {
      showSnackbar({ type: "error", message: "Completa los datos de la tarjeta." });
      return;
    }
    if (!cardholderName.trim()) {
      showSnackbar({ type: "error", message: "Ingresa el nombre del titular." });
      return;
    }
    try {
      setIsSaving(true);
      setupMutation.mutate(userId, {
        onSuccess: async (res) => {
          const clientSecret = res.client_secret;
          const { setupIntent, error } = await stripe.confirmSetupIntent(clientSecret, {
            paymentMethodType: "Card",
            paymentMethodData: { billingDetails: { name: cardholderName } },
          });
          if (error) {
            setIsSaving(false);
            showSnackbar({ type: "error", message: error.message || "Fallo al guardar." });
            return;
          }
          if (setupIntent?.status === "Succeeded") {
            showSnackbar({ type: "success", message: "Tarjeta guardada correctamente." });
            setIsModalVisible(false);
            setCardholderName("");
            setCardDetails(null);
            listMutation.mutate(userId, {
              onSuccess: (res) => setSavedPaymentMethods(res.data || []),
            });
          }
          setIsSaving(false);
        },
        onError: () => {
          setIsSaving(false);
          showSnackbar({ type: "error", message: "No se pudo guardar la tarjeta." });
        },
      });
    } catch {
      setIsSaving(false);
      showSnackbar({ type: "error", message: "Error inesperado al guardar la tarjeta." });
    }
  };

  const handlePay = async () => {
    if (!selectedCard || !orderId || isProcessing) return;
    const method = savedPaymentMethods.find((m) => m.id === selectedCard);
    if (!method) return;
    setIsProcessing(true);
    try {
      await payMutation.mutateAsync({
        amount: parseInt(total as string) * 100,
        currency: "mxn",
        user_id: userId,
        payment_method_id: method.id,
      });
      await ORDER_SERVICE.confirmPayment(orderId as string);
      
      if (user?.userId) {
        const updatedPoints = await USERS_SERVICE.getUserPoints(user.userId);
        await updateUser({ points: updatedPoints.points });
      }
      
      queryClient.invalidateQueries({ queryKey: ["my-orders"] });
      showSnackbar({ type: "success", message: "Pago realizado con éxito." });
      router.replace("/(mainpages)/orders");
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.detail?.message ||
        error?.response?.data?.message ||
        "No se pudo procesar tu pago. Intenta nuevamente.";
      showSnackbar({ type: "error", message: errorMessage });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader title="Métodos de pago" />
        </View>

        <ScrollView className="flex-1 bg-cream-100 px-4 pt-4 mb-8">
          <View className="bg-cream-100 p-6 rounded-2xl mb-6">
            {listMutation.isPending ? (
              <ActivityIndicator />
            ) : savedPaymentMethods.length > 0 ? (
              <View>
                {savedPaymentMethods.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => setSelectedCard(item.id)}
                    className={`flex-row items-center justify-between border-2 py-4 p-4 rounded-3xl mb-3 ${
                      selectedCard === item.id
                        ? "border-brown-300 bg-[#FAF7F2]"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <View className="flex-row items-center">
                      <View
                        className={`p-2 rounded-lg mr-3 ${
                          selectedCard === item.id ? "bg-[#EEE2D4]" : "bg-[#F5F5F5]"
                        }`}
                      >
                        <Icon.Card width={28} height={28} fill="#9C6C44" />
                      </View>
                      <View>
                        <Text className="text-gray-800 font-semibold text-[15px]">
                          {item.card.brand.toUpperCase()} **** **** **** {item.card.last4}
                        </Text>
                        <Text className="text-gray-500 mt-1 text-[13px]">
                          Vence {item.card.exp_month}/{item.card.exp_year}
                        </Text>
                      </View>
                    </View>
                    <View
                      className={`w-[22px] h-[22px] rounded-full border-2 items-center justify-center ${
                        selectedCard === item.id ? "border-[#9C6C44]" : "border-[#BBB]"
                      }`}
                    >
                      {selectedCard === item.id && <View className="w-[10px] h-[10px] rounded-full bg-[#9C6C44]" />}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <View className="border border-gray-200 bg-white rounded-xl py-8 items-center justify-center">
                <Text className="text-gray-500 text-base font-poppinsBold">
                  No tienes tarjetas guardadas
                </Text>
              </View>
            )}
          </View>

          <TouchableOpacity
            onPress={() => setIsModalVisible(true)}
            className="bg-white border border-dashed border-gray-400 py-4 rounded-xl mb-10 flex-row items-center justify-center"
          >
            <Text className="text-brown-600 text-lg font-semibold">+ Agregar nueva tarjeta</Text>
          </TouchableOpacity>
        </ScrollView>

        {selectedCard && (
          <View className={`absolute left-0 right-0 ${Platform.OS === "ios" ? "bottom-[120px]" : "bottom-[110px]"} px-4`}>
            <TouchableOpacity
              onPress={handlePay}
              disabled={isProcessing}
              className={`bg-[#9C6C44] py-4 rounded-3xl items-center justify-center`}
            >
              {isProcessing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white text-[20px] font-bold">Pagar ${total}</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>

      <Modal animationType="slide" transparent visible={isModalVisible} onRequestClose={() => setIsModalVisible(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
          <Pressable
            className="flex-1 justify-center items-center bg-[rgba(0,0,0,0.6)]"
            onPress={() => setIsModalVisible(false)}
          >
            <Pressable className="w-[90%] max-w-md">
              <View className="bg-white pt-3 pb-7 px-4 rounded-xl justify-center items-center">
                <Text className="font-poppinsBold text-2xl text-center my-3 text-brown-600">
                  Agregar nueva tarjeta
                </Text>
                <TextInput
                  placeholder="Nombre del titular"
                  placeholderTextColor="#9CA3AF"
                  value={cardholderName}
                  onChangeText={setCardholderName}
                  className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                />
                <CardForm
                  onFormComplete={(details) => setCardDetails(details)}
                  style={{ width: "100%", height: 280 }}
                  cardStyle={{
                    backgroundColor: "#f9fafb",
                    textColor: "#111827",
                    borderWidth: 1,
                    borderColor: "#d1d5db",
                    borderRadius: 10,
                    placeholderColor: "#9CA3AF",
                  }}
                />
                <TouchableOpacity
                  onPress={handleSaveCard}
                  disabled={isSaving}
                  className={`w-full py-3 rounded-xl mt-6 ${isSaving ? "bg-gray-400" : "bg-green-600"}`}
                >
                  {isSaving ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text className="text-white text-center text-lg font-semibold">
                      Guardar tarjeta
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </KeyboardAvoidingView>
  );
}
