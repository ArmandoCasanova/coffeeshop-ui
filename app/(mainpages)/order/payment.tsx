import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  FlatList,
  ScrollView,
} from "react-native";
import { CardField, useStripe } from "@stripe/stripe-react-native";

interface PaymentMethod {
  id: string;
  card: {
    brand: string;
    last4: string;
  };
}

export default function PaymentScreen() {
  const stripe = useStripe();
  const [cardDetails, setCardDetails] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [savedPaymentMethods, setSavedPaymentMethods] = useState<
    PaymentMethod[]
  >([]);

  const customerId = "cus_TMXaSPANUZRgXt";

  // ================================
  // 🔹 Obtener métodos guardados
  // ================================
  const fetchSavedMethods = async () => {
    console.log("🟦 [fetchSavedMethods] Iniciando fetch...");
    try {
      const res = await fetch(
        `http://192.168.0.128:8000/api/v1/payment/list-payment-methods/${customerId}`
      );
      console.log("🟩 [fetchSavedMethods] status:", res.status);
      const data = await res.json();
      console.log("🟩 [fetchSavedMethods] data:", data);

      if (Array.isArray(data.data)) {
        setSavedPaymentMethods(data.data);
        console.log("✅ Métodos guardados actualizados:", data.data.length);
      } else {
        console.warn("⚠️ Respuesta inesperada del backend:", data);
      }
    } catch (err) {
      console.error("❌ [fetchSavedMethods] Error:", err);
    }
  };

  useEffect(() => {
    fetchSavedMethods();
  }, []);

  // ================================
  // 🔹 Guardar nueva tarjeta
  // ================================
 const handleSaveCard = async () => {
  console.log("🟦 [handleSaveCard] Iniciando...");
  try {
    if (!cardDetails?.complete) {
      Alert.alert("Error", "Completa los datos de la tarjeta.");
      console.warn("⚠️ [handleSaveCard] Tarjeta incompleta:", cardDetails);
      return;
    }

    setIsProcessing(true);

    // 1️⃣ Crear SetupIntent en el backend
    console.log("📤 [handleSaveCard] Creando SetupIntent...");
    const setupRes = await fetch(
      `http://192.168.0.128:8000/api/v1/payment/create-setup-intent/${customerId}`,
      { method: "POST" }
    );

    const setupData = await setupRes.json();
    console.log("🟩 [handleSaveCard] SetupIntent creado:", setupData);

    const { client_secret } = setupData;

    if (!client_secret) {
      console.error("❌ [handleSaveCard] client_secret ausente");
      Alert.alert("Error", "No se pudo crear el SetupIntent.");
      setIsProcessing(false);
      return;
    }

    // 2️⃣ ALTERNATIVA: Usar confirmSetupIntent directamente con el CardField
    // Sin createPaymentMethod
    console.log("📤 [handleSaveCard] Confirmando SetupIntent directamente...");
    const { setupIntent, error } = await stripe.confirmSetupIntent(
      client_secret,
      {
        paymentMethodType: "Card",
        // No necesitas paymentMethodId aquí
      }
    );

    console.log("🟩 [handleSaveCard] SetupIntent response:", setupIntent);
    if (error) {
      console.log("🟥 [handleSaveCard] Error:", error);
    }

    if (error) {
      console.error("❌ [handleSaveCard] Error confirmando SetupIntent:", error);
      Alert.alert("Error", error.message || "No se pudo guardar la tarjeta.");
      setIsProcessing(false);
      return;
    }

    if (setupIntent?.status === "succeeded") {
      console.log("✅ [handleSaveCard] Tarjeta guardada correctamente");
      Alert.alert("Éxito 🎉", "Tarjeta guardada correctamente.");
      setCardDetails(null);
      await fetchSavedMethods();
    } else {
      console.warn("⚠️ [handleSaveCard] SetupIntent status:", setupIntent?.status);
      Alert.alert("Atención", `Estado: ${setupIntent?.status || "desconocido"}`);
    }

  } catch (err) {
    console.error("❌ [handleSaveCard] Error general:", err);
    Alert.alert("Error", "Hubo un problema al guardar la tarjeta.");
  } finally {
    setIsProcessing(false);
  }
};

  // ================================
  // 🔹 Pagar con tarjeta guardada
  // ================================
  const handlePayWithCard = async (method: PaymentMethod) => {
    console.log("🟦 [handlePayWithCard] Iniciando pago con:", method.id);
    try {
      setIsProcessing(true);

      const res = await fetch(
        "http://192.168.0.128:8000/api/v1/payment/pay-with-saved-method",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: 1000,
            currency: "mxn",
            customer_id: customerId,
            payment_method_id: method.id,
          }),
        }
      );

      console.log("🟩 [handlePayWithCard] status:", res.status);
      const data = await res.json();
      console.log("🟩 [handlePayWithCard] data:", data);

      if (data.status === "succeeded") {
        console.log("✅ [handlePayWithCard] Pago realizado correctamente");
        Alert.alert("Éxito 🎉", "Pago realizado correctamente.");
      } else {
        console.warn("⚠️ [handlePayWithCard] Pago no completado:", data);
        Alert.alert("Error", data.detail || "No se pudo completar el pago.");
      }
    } catch (err) {
      console.error("❌ [handlePayWithCard] Error general:", err);
      Alert.alert("Error", "Hubo un problema al procesar el pago.");
    } finally {
      setIsProcessing(false);
    }
  };

  // ================================
  // 🔹 Eliminar método de pago
  // ================================
  const handleDeleteCard = async (paymentMethodId: string) => {
    console.log("🟦 [handleDeleteCard] Eliminando tarjeta:", paymentMethodId);
    Alert.alert("Eliminar tarjeta", "¿Seguro que quieres eliminar esta tarjeta?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          try {
            setIsProcessing(true);
            const res = await fetch(
              `http://192.168.0.128:8000/api/v1/payment/delete-payment-method/${paymentMethodId}`,
              { method: "DELETE" }
            );
            console.log("🟩 [handleDeleteCard] status:", res.status);
            const data = await res.json();
            console.log("🟩 [handleDeleteCard] data:", data);

            if (res.ok) {
              console.log("✅ [handleDeleteCard] Tarjeta eliminada correctamente");
              Alert.alert("Listo ✅", "La tarjeta fue eliminada correctamente.");
              await fetchSavedMethods();
            } else {
              console.warn("⚠️ [handleDeleteCard] Error del backend:", data);
              Alert.alert("Error", data.detail || "No se pudo eliminar la tarjeta.");
            }
          } catch (err) {
            console.error("❌ [handleDeleteCard] Error general:", err);
            Alert.alert("Error", "Hubo un problema al eliminar la tarjeta.");
          } finally {
            setIsProcessing(false);
          }
        },
      },
    ]);
  };

  // ================================
  // 🔹 Render
  // ================================
  return (
    <ScrollView className="flex-1 bg-gray-50 px-4 pt-8">
      <View className="bg-white p-6 rounded-2xl shadow-md mb-6">
        <Text className="text-xl font-bold text-gray-900 text-center mb-4">
          Mis métodos de pago 💳
        </Text>

        {savedPaymentMethods.length > 0 ? (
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
                    disabled={isProcessing}
                    className="bg-blue-600 px-3 py-1 rounded-lg"
                  >
                    <Text className="text-white font-semibold text-sm">Pagar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleDeleteCard(item.id)}
                    disabled={isProcessing}
                    className="bg-red-500 px-3 py-1 rounded-lg"
                  >
                    <Text className="text-white font-semibold text-sm">Eliminar</Text>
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
          style={{
            width: "100%",
            height: 50,
            marginVertical: 20,
          }}
          onCardChange={(card) => {
            console.log("💳 [CardField] Cambio en tarjeta:", card);
            setCardDetails(card);
          }}
        />

        <TouchableOpacity
          onPress={handleSaveCard}
          disabled={isProcessing}
          className="bg-green-600 py-3 rounded-xl"
        >
          {isProcessing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white text-center text-lg font-semibold">
              Guardar tarjeta
            </Text>
          )}
        </TouchableOpacity>

        <Text className="text-xs text-center text-gray-400 mt-4">
          Usa la tarjeta de prueba 4242 4242 4242 4242
        </Text>
      </View>
    </ScrollView>
  );
}
