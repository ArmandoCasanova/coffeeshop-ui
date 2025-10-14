import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Pressable,
} from "react-native";
import { PaymentCard, type NewCardData } from ".";
import { Icon } from "@/constants/images";
import { useState } from "react";
import getCardColor from "@/constants/defaultValues/bankColors";

type CardData = {
  id: string;
  name: string;
  cardNumber: string;
  cvv: string;
  expiryMonth: string;
  expiryYear: string;
};

const initialCardsData: CardData[] = [
  {
    id: "1",
    name: "Master Card",
    cardNumber: "5142222233334444",
    cvv: "123",
    expiryMonth: "12",
    expiryYear: "25",
  },
  {
    id: "2",
    name: "Ana Gonzalez",
    cardNumber: "4555666677778888",
    cvv: "456",
    expiryMonth: "08",
    expiryYear: "26",
  },
  {
    id: "3",
    name: "Ana Gonzalez",
    cardNumber: "5408666677778888",
    cvv: "456",
    expiryMonth: "08",
    expiryYear: "26",
  },
  {
    id: "4",
    name: "Ana Gonzalez",
    cardNumber: "5332666677778888",
    cvv: "456",
    expiryMonth: "08",
    expiryYear: "26",
  },
];

export default function CardsView() {
  const [cards, setCards] = useState<CardData[]>(initialCardsData);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleAddCard = (newCardData: NewCardData) => {
    const newCard: CardData = {
      id: Date.now().toString(),
      ...newCardData,
    };
    setCards((prevCards) => [...prevCards, newCard]);
    setIsModalVisible(false);
  };

  const handleDeleteCard = (idToDelete: string) => {
    setCards((prevCards) => prevCards.filter((card) => card.id !== idToDelete));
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
          {cards.map((card, index) => (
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
          ))}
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
              <View className="bg-white pt-3 pb-7 px-3 rounded-xl justify-center items-center" >
                <Text className="font-poppinsBold text-2xl text-center my-3 p-3 px-4 text-brown-600 ">Rellena los campos de tu tarjeta nueva</Text>
                <PaymentCard isNewCard={true} onSave={handleAddCard} />
              </View>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </KeyboardAvoidingView>
  );
}
