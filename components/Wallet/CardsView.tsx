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
} from "react-native";
import { PaymentCard, type NewCardData } from ".";
import { Icon } from "@/constants/images";
import { useEffect, useState } from "react";
import getCardColor from "@/constants/defaultValues/bankColors";
import { useListPaymentMethods } from "@/hooks/payments/useListPaymentMethods";
import { useSetupIntent } from "@/hooks/payments/useSetupIntent";
import { useDeletePaymentMethod } from "@/hooks/payments/useDeletePaymentMethod";

type CardData = {
  id: string;
  name: string;
  cardNumber: string;
  cvv: string;
  expiryMonth: string;
  expiryYear: string;
};

export default function CardsView() {
  const [cards, setCards] = useState<CardData[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const listMutation = useListPaymentMethods();
  const deleteMutation = useDeletePaymentMethod();
  const customerId = "cus_TMXaSPANUZRgXt";

  useEffect(() => {
    listMutation.mutate(customerId, {
      onSuccess: (res) => {
        const stripeCards = res.data || [];
        const formattedCards = stripeCards.map((card: any) => ({
          id: card.id,
          name: card.billing_details?.name || "Titular de la tarjeta",
          cardNumber: `•••• •••• •••• ${card.card?.last4}`,
          cvv: "***",
          expiryMonth: String(card.card?.exp_month || ""),
          expiryYear: String(card.card?.exp_year || "").slice(-2),
        }));
        setCards(formattedCards);
      },
    });
  }, []);

  const handleAddCard = (newCardData: NewCardData) => {
    const newCard: CardData = {
      id: Date.now().toString(),
      ...newCardData,
    };
    setCards((prevCards) => [...prevCards, newCard]);
    setIsModalVisible(false);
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
              listMutation.mutate(customerId, {
                onSuccess: (res) => {
                  const stripeCards = res.data || [];
                  const formattedCards = stripeCards.map((card: any) => ({
                    id: card.id,
                    name: card.billing_details?.name || "Usuario",
                    cardNumber: `•••• •••• •••• ${card.card?.last4}`,
                    cvv: "***",
                    expiryMonth: String(card.card?.exp_month || ""),
                    expiryYear: String(card.card?.exp_year || "").slice(-2),
                  }));
                  setCards(formattedCards);
                },
              });
            },
            onError: () => {
              Alert.alert("Error", "No se pudo eliminar la tarjeta.");
            },
          });
        },
      },
    ]);
  };

  const handleCancelAddCard = () => {
    setIsModalVisible(false);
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
            cards.map((card, index) => (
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
            ))
          ) : (
            <Text className="text-gray-500 mt-4">
              No tienes tarjetas guardadas.
            </Text>
          )}
        </ScrollView>

        <TouchableOpacity
          className="w-[50px] h-[50px] items-center justify-center rounded-full self-center"
          onPress={() => setIsModalVisible(true)}
        >
          <Icon.AddCard width={56} />
        </TouchableOpacity>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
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
              <View className="bg-white pt-3 pb-7 px-3 rounded-xl justify-center items-center">
                <Text className="font-poppinsBold text-2xl text-center my-3 p-3 px-4 text-brown-600">
                  Rellena los campos de tu tarjeta nueva
                </Text>

                <PaymentCard isNewCard={true} onSave={handleAddCard} />
              </View>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </KeyboardAvoidingView>
  );
}
