import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
  FlatList,
} from "react-native";
import { CardForm, useStripe } from "@stripe/stripe-react-native";
import { useListPaymentMethods } from "@/hooks/payments/useListPaymentMethods";
import { useSetupIntent } from "@/hooks/payments/useSetupIntent";
import { usePayWithSavedMethod } from "@/hooks/payments/usePayWithSavedMethods";
import { useDeletePaymentMethod } from "@/hooks/payments/useDeletePaymentMethod";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PaymentScreen() {
  const stripe = useStripe();
  const [userId, setUserId] = useState<string>("");

  const [cardDetails, setCardDetails] = useState<any>(null);
  const [savedPaymentMethods, setSavedPaymentMethods] = useState<any[]>([]);

  const listMutation = useListPaymentMethods();
  const setupMutation = useSetupIntent();
  const payMutation = usePayWithSavedMethod();
  const deleteMutation = useDeletePaymentMethod();

  useEffect(() => {
    listMutation.mutate(userId, {
      onSuccess: (res) => {
        setSavedPaymentMethods(res.data || []);
      },
    });
  }, []);

    useEffect(() => {
    const fetchUserId = async () => {
      const id = (await AsyncStorage.getItem("userId")) || "";
      console.log(id)
      setUserId(id);
    };
    fetchUserId();
  }, []);

  const handleSaveCard = async () => {
    if (!cardDetails?.complete) {
      Alert.alert("Error", "Completa los datos de la tarjeta.");
      return;
    }

    setupMutation.mutate(userId, {
      onSuccess: async (res) => {
        const client_secret = res.client_secret;

        const { setupIntent, error } = await stripe.confirmSetupIntent(
          client_secret,
          { paymentMethodType: "Card" }
        );

        if (error) {
          return Alert.alert("Error", error.message || "Fallo al guardar.");
        }
        if (setupIntent?.status === "Succeeded") {
          Alert.alert("Listo ", "Tarjeta guardada correctamente.");
          listMutation.mutate(userId, {
            onSuccess: (res) => {
              setSavedPaymentMethods(res.data || []);
            },
          });
        }
      },
    });
  };

  const handlePayWithCard = (method: any) => {
    console.log("user_id: ", userId)
    console.log("payment_id: ", method.id)
    payMutation.mutate({
      amount: 1000,
      currency: "mxn",
      user_id: userId,
      payment_method_id: method.id,
    });
  };

  const handleDeleteCard = (methodId: string) => {
    deleteMutation.mutate(methodId, {
      onSuccess: () =>
        listMutation.mutate(userId, {
          onSuccess: (res) => setSavedPaymentMethods(res.data || []),
        }),
    });
  };

  return (
    <ScrollView className="flex-1 bg-gray-50 px-4 pt-8">
      <View className="bg-white p-6 rounded-2xl shadow-md mb-6">
        <Text className="text-xl font-bold text-gray-900 text-center mb-4">
          Mis métodos de pago 
        </Text>

        {listMutation.isPending ? (
          <ActivityIndicator />
        ) : savedPaymentMethods.length > 0 ? (
          <FlatList
            data={savedPaymentMethods}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View className="flex-row justify-between items-center mb-3 p-3 border border-gray-200 rounded-xl">
                <Text className="text-gray-700">
                  {item.card.brand.toUpperCase()} •••• {item.card.last4}
                </Text>
                <View className="flex-row gap-2">
                  <TouchableOpacity
                    onPress={() => handlePayWithCard(item)}
                    className="bg-blue-600 px-3 py-1 rounded-lg"
                  >
                    <Text className="text-white font-semibold text-sm">
                      Pagar
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDeleteCard(item.id)}
                    className="bg-red-500 px-3 py-1 rounded-lg"
                  >
                    <Text className="text-white font-semibold text-sm">
                      Eliminar
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        ) : (
          <Text className="text-center text-gray-500">
            No tienes tarjetas guardadas.
          </Text>
        )}
      </View>

      <View className="bg-white p-6 rounded-2xl shadow-md mb-12">
        <Text className="text-xl font-bold text-gray-900 text-center mb-4">
          Agregar nueva tarjeta
        </Text>

        <CardForm
          onFormComplete={(details) => {
            setCardDetails(details);
          }}
          style={{
            width: "100%",
            height: 300,
            marginVertical: 10,
          }}
          cardStyle={{
            backgroundColor: "#f3f4f6", 
            textColor: "#111827",
            fontSize: 16,
            borderWidth: 1,
            borderColor: "#d1d5db",
            borderRadius: 12,
            placeholderColor: "#9ca3af",
          }}
        />

        <TouchableOpacity
          onPress={handleSaveCard}
          disabled={setupMutation.isPending}
          className="bg-green-600 py-3 rounded-xl mt-4"
        >
          {setupMutation.isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white text-center text-lg font-semibold">
              Guardar tarjeta
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
