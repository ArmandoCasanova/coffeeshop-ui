import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, ScrollView, Alert, FlatList } from "react-native";
import { CardField, useStripe } from "@stripe/stripe-react-native";
import { useListPaymentMethods } from "@/hooks/payments/useListPaymentMethods";
import { useSetupIntent } from "@/hooks/payments/useSetupIntent";
import { usePayWithSavedMethod } from "@/hooks/payments/usePayWithSavedMethods";
import { useDeletePaymentMethod } from "@/hooks/payments/useDeletePaymentMethod";

export default function PaymentScreen() {
  const stripe = useStripe();
  const customerId = "cus_TMXaSPANUZRgXt";

  const [cardDetails, setCardDetails] = useState<any>(null);
  const [savedPaymentMethods, setSavedPaymentMethods] = useState<any[]>([]);

  const listMutation = useListPaymentMethods();
  const setupMutation = useSetupIntent();
  const payMutation = usePayWithSavedMethod();
  const deleteMutation = useDeletePaymentMethod();

  useEffect(() => {
    listMutation.mutate(customerId, {
      onSuccess: (res) => {
        setSavedPaymentMethods(res.data || []);
      },
    });
  }, []);

  const handleSaveCard = async () => {
    if (!cardDetails?.complete) {
      Alert.alert("Error", "Completa los datos de la tarjeta.");
      return;
    }

    setupMutation.mutate(customerId, {
      onSuccess: async (res) => {
        const client_secret = res.client_secret;
        const { setupIntent, error } = await stripe.confirmSetupIntent(
          client_secret,
          { paymentMethodType: "Card" }
        );

        if (error) return Alert.alert("Error", error.message || "Fallo al guardar.");

        if (setupIntent?.status === "succeeded") {
          Alert.alert("Listo 🎉", "Tarjeta guardada correctamente.");
          listMutation.mutate(customerId, {
            onSuccess: (res) => {
              setSavedPaymentMethods(res.data || []);
            },
          });
        }
      },
    });
  };

  const handlePayWithCard = (method: any) => {
    payMutation.mutate({
      amount: 1000,
      currency: "mxn",
      customer_id: customerId,
      payment_method_id: method.id,
    });
  };

  const handleDeleteCard = (methodId: string) => {
    deleteMutation.mutate(methodId, {
      onSuccess: () =>
        listMutation.mutate(customerId, {
          onSuccess: (res) => setSavedPaymentMethods(res.data || []),
        }),
    });
  };

  return (
    <ScrollView className="flex-1 bg-gray-50 px-4 pt-8">
      <View className="bg-white p-6 rounded-2xl shadow-md mb-6">
        <Text className="text-xl font-bold text-gray-900 text-center mb-4">Mis métodos de pago 💳</Text>
        {listMutation.isPending ? (
          <ActivityIndicator />
        ) : savedPaymentMethods.length > 0 ? (
          <FlatList
            data={savedPaymentMethods}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View className="flex-row justify-between items-center mb-3 p-3 border border-gray-200 rounded-xl">
                <Text className="text-gray-700">{item.card.brand.toUpperCase()} •••• {item.card.last4}</Text>
                <View className="flex-row gap-2">
                  <TouchableOpacity onPress={() => handlePayWithCard(item)} className="bg-blue-600 px-3 py-1 rounded-lg">
                    <Text className="text-white font-semibold text-sm">Pagar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDeleteCard(item.id)} className="bg-red-500 px-3 py-1 rounded-lg">
                    <Text className="text-white font-semibold text-sm">Eliminar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        ) : (
          <Text className="text-center text-gray-500">No tienes tarjetas guardadas.</Text>
        )}
      </View>

      <View className="bg-white p-6 rounded-2xl shadow-md mb-12">
        <Text className="text-xl font-bold text-gray-900 text-center mb-4">Agregar nueva tarjeta</Text>

        <CardField
          postalCodeEnabled={false}
          placeholders={{ number: "4242 4242 4242 4242" }}
          cardStyle={{
            backgroundColor: "#e5e7eb",
            textColor: "#000000",
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#e5e7eb",
          }}
          style={{ width: "100%", height: 50, marginVertical: 20 }}
          onCardChange={setCardDetails}
        />

        <TouchableOpacity onPress={handleSaveCard} disabled={setupMutation.isPending} className="bg-green-600 py-3 rounded-xl">
          {setupMutation.isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white text-center text-lg font-semibold">Guardar tarjeta</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
