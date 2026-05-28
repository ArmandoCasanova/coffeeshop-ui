import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Pressable,
  ActivityIndicator,
  Alert,
  TextInput,
} from "react-native";
import { CardForm, useStripe } from "@stripe/stripe-react-native";
import { Icon } from "@/constants/images";
import getCardColor from "@/constants/defaultValues/bankColors";
import { useListPaymentMethods } from "@/hooks/payments/useListPaymentMethods";
import { useSetupIntent } from "@/hooks/payments/useSetupIntent";
import { useDeletePaymentMethod } from "@/hooks/payments/useDeletePaymentMethod";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PaymentCard } from ".";
import { PAYMENT_SERVICE } from "@/services/payments";

type CardData = {
  id: string;
  name: string;
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
};

export default function CardsView() {
  const stripe = useStripe();

  const [cards, setCards] = useState<CardData[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [userId, setUserId] = useState<string>("");
  const [cardDetails, setCardDetails] = useState<any>(null);
  const [cardholderName, setCardholderName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const listMutation = useListPaymentMethods();
  const setupMutation = useSetupIntent();
  const deleteMutation = useDeletePaymentMethod();
  const fetchedPaymentMethodsRef = useRef(false);

  useEffect(() => {
    const fetchUserId = async () => {
      const id = (await AsyncStorage.getItem("userId")) || "";
      setUserId(id);
    };
    fetchUserId();
  }, []);

  useEffect(() => {
    if (!userId) return;
    if (fetchedPaymentMethodsRef.current) return;
    fetchedPaymentMethodsRef.current = true;
    listMutation.mutate(userId, {
      onSuccess: (res) => {
        const stripeCards = res.data || [];
        const formattedCards = stripeCards.map((card: any) => ({
          id: card.id,
          name: card.billing_details?.name || "Titular de la tarjeta",
          cardNumber: `**** **** **** ${card.card?.last4}`,
          expiryMonth: String(card.card?.exp_month || ""),
          expiryYear: String(card.card?.exp_year || "").slice(-2),
        }));
        setCards(formattedCards);
      },
      onError: () => {
        fetchedPaymentMethodsRef.current = false;
      }
    });
  }, [userId, listMutation]);

  const handleSaveCard = async () => {
    if (!cardDetails?.complete) {
      return Alert.alert("Error", "Completa los datos de la tarjeta.");
    }
    if (!cardholderName.trim()) {
      return Alert.alert("Error", "Ingresa el nombre del titular.");
    }

    try {
      setIsSaving(true);

      setupMutation.mutate(userId, {
        onSuccess: async (res) => {
          const clientSecret = res?.client_secret as string | undefined;
          if (!clientSecret || typeof clientSecret !== 'string' || !clientSecret.includes('_secret_')) {
            setIsSaving(false);
            return Alert.alert("Error", "No se pudo iniciar la verificación de la tarjeta. Intenta nuevamente.");
          }

          let setupIntent, error;
          try {
            ({ setupIntent, error } = await stripe.confirmSetupIntent(
              clientSecret,
              {
                paymentMethodType: "Card",
                paymentMethodData: {
                  billingDetails: { name: cardholderName },
                },
              }
            ));
          } catch (e: any) {
            setIsSaving(false);
            return Alert.alert("Error", e?.message || "No se pudo confirmar la tarjeta.");
          }

          if (error) {
            console.log("Stripe Error:", error);
            setIsSaving(false);
            return Alert.alert(
              "Error",
              error.message || "Fallo al guardar la tarjeta."
            );
          }

          if (setupIntent?.status?.toLowerCase?.() === "succeeded") {
            Alert.alert("Listo", "Tarjeta guardada correctamente");
            setIsModalVisible(false);
            setCardholderName("");
            setCardDetails(null);
            listMutation.mutate(userId, {
              onSuccess: (res) => {
                const stripeCards = res.data || [];
                const formattedCards = stripeCards.map((card: any) => ({
                  id: card.id,
                  name: card.billing_details?.name || "Titular de la tarjeta",
                  cardNumber: `**** **** **** ${card.card?.last4}`,
                  expiryMonth: String(card.card?.exp_month || ""),
                  expiryYear: String(card.card?.exp_year || "").slice(-2),
                }));
                setCards(formattedCards);
              },
            });
          }
          setIsSaving(false);
        },
        onError: () => {
          setIsSaving(false);
          Alert.alert("Error", "No se pudo crear la configuración de la tarjeta. Intenta más tarde.");
        }
      });
    } catch (error) {
      console.error(error);
      setIsSaving(false);
    }
  };

  const handleDeleteCard = (idToDelete: string) => {
    Alert.alert("Eliminar tarjeta", "¿Seguro que deseas eliminar esta tarjeta?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => {
          deleteMutation.mutate(idToDelete, {
            onSuccess: () => {
              listMutation.mutate(userId, {
                onSuccess: (res) => {
                  const stripeCards = res.data || [];
                  const formattedCards = stripeCards.map((card: any) => ({
                    id: card.id,
                    name: card.billing_details?.name || "Usuario",
                    cardNumber: `**** **** **** ${card.card?.last4}`,
                    expiryMonth: String(card.card?.exp_month || ""),
                    expiryYear: String(card.card?.exp_year || "").slice(-2),
                  }));
                  setCards(formattedCards);
                },
              });
            },
          });
        },
      },
    ]);
  };

  const handleCancelAddCard = () => {
    setIsModalVisible(false);
    setCardDetails(null);
    setCardholderName("");
  };

  const handleManageCards = async () => {
    try {
      if (!userId) {
        Alert.alert("Error", "No se encontró el usuario.");
        return;
      }
      // aseguramos customer en backend (no estrictamente necesario para PaymentSheet en setup mode, pero útil a futuro)
      await PAYMENT_SERVICE.get_or_create_customer(userId);
      // crear SetupIntent en backend
      const setup = await PAYMENT_SERVICE.create_setup_intent(userId);
      const clientSecret = setup?.client_secret as string | undefined;
      if (!clientSecret || !clientSecret.includes('_secret_')) {
        await PAYMENT_SERVICE.log_mobile_error({ message: 'setupIntent sin client_secret válido' });
        setIsModalVisible(true);
        return;
      }
      const { error: initError } = await stripe.initPaymentSheet({
        setupIntentClientSecret: clientSecret,
        merchantDisplayName: 'CoffeeApp',
        defaultBillingDetails: { name: cardholderName || 'Usuario CoffeeApp' },
      });
      if (initError) {
        await PAYMENT_SERVICE.log_mobile_error({ message: `initPaymentSheet error: ${initError.message}`, context: { code: initError.code } });
        setIsModalVisible(true);
        return;
      }
      const { error: presentError } = await stripe.presentPaymentSheet();
      if (presentError) {
        await PAYMENT_SERVICE.log_mobile_error({ message: `presentPaymentSheet error: ${presentError.message}`, context: { code: presentError.code } });
        if (presentError.code !== 'Canceled') {
          Alert.alert("No se pudo guardar la tarjeta.");
        }
        return;
      }
      listMutation.mutate(userId, {
        onSuccess: (res) => {
          const stripeCards = res.data || [];
          const formattedCards = stripeCards.map((card: any) => ({
            id: card.id,
            name: card.billing_details?.name || "Titular de la tarjeta",
            cardNumber: `**** **** **** ${card.card?.last4}`,
            expiryMonth: String(card.card?.exp_month || ""),
            expiryYear: String(card.card?.exp_year || "").slice(-2),
          }));
          setCards(formattedCards);
        },
      });
    } catch (e: any) {
      await PAYMENT_SERVICE.log_mobile_error({
        message: `handleManageCards exception: ${e?.message || String(e)}`,
      });
      Alert.alert("Error", "No se pudo gestionar tus tarjetas en este momento.");
      // Fallback al formulario manual
      setIsModalVisible(true);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
    >
      <ScrollView className="mb-10" showsVerticalScrollIndicator={false}>
        <View className="flex items-center justify-center p-6">
          <Text className="text-2xl font-poppinsMedium text-brown-300 my-3 text-center">
            Agrega tus tarjetas para pagar en línea ¡más rápido!
          </Text>
        </View>

        <ScrollView
          className="my-4"
          contentContainerStyle={{ alignItems: "center", paddingVertical: 24 }}
          showsVerticalScrollIndicator={false}
        >
          {listMutation.isPending || deleteMutation.isPending ? (
            <ActivityIndicator size="large" color="#000" />
          ) : cards.length > 0 ? (
            cards.map((card, index) => {          
              return (
                <View
                  key={card.id}
                  className="w-[90%] max-w-md shadow-2xl"
                  style={{
                    marginTop: index === 0 ? 0 : -50,
                    zIndex: cards.length + index,
                    elevation: cards.length - index,
                  }}
                >
                  <PaymentCard
                    {...card}
                    onDelete={handleDeleteCard}
                    cardColor={getCardColor(card.cardNumber)}
                  />
                </View>
              );
            })
          ) : (
            <Text className="text-gray-500 mt-4">
              No tienes tarjetas guardadas.
            </Text>
          )}
        </ScrollView>

        <TouchableOpacity
          className="w-[50px] h-[50px] items-center justify-center rounded-full self-center"
          onPress={handleManageCards}
        >
          <Icon.AddCard width={56} />
        </TouchableOpacity>
      </ScrollView>
      <Modal
        animationType="slide"
        transparent
        visible={isModalVisible}
        onRequestClose={handleCancelAddCard}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <Pressable
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0, 0, 0, 0.6)",
            }}
            onPress={handleCancelAddCard}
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
                  className="w-full border border-gray-300 rounded-lg p-3 mb-4 "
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
                  className={`w-full py-3 rounded-xl mt-6 ${
                    isSaving ? "bg-gray-400" : "bg-green-600"
                  }`}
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
