import { View, Text, ScrollView } from "react-native";
import { PaymentCard } from ".";

export default function CardsView() {
  const cardsData = [
    {
      id: "1",
      name: "Rodrigo Vega",
      cardNumber: "1111222233334444",
      cvv: "123",
      expiryMonth: "12",
      expiryYear: "25",
    },
    {
      id: "2",
      name: "Ana Gonzalez",
      cardNumber: "5555666677778888",
      cvv: "456",
      expiryMonth: "08",
      expiryYear: "26",
    },
    {
      id: "3",
      name: "Carlos Sanchez",
      cardNumber: "9999888877776666",
      cvv: "789",
      expiryMonth: "05",
      expiryYear: "24",
    },
    {
      id: "4",
      name: "María López",
      cardNumber: "4444333322221111",
      cvv: "012",
      expiryMonth: "11",
      expiryYear: "27",
    },
    {
      id: "5",
      name: "Javier Morales",
      cardNumber: "2222333344445555",
      cvv: "234",
      expiryMonth: "03",
      expiryYear: "24",
    },
  ];

  return (
    <View>
      <View className="flex items-center justify-center p-6 ">
        <Text className="text-2xl font-poppinsMedium text-brown-300 my-3 text-center">
          Agrega tus tarjetas para pagar en línea ¡más rápido!
        </Text>
      </View>
      <ScrollView
        className="my-4"
        contentContainerStyle={{ alignItems: "center", paddingVertical: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {cardsData.map((card, index) => (
          <View
            key={card.id}
            className="w-[90%] max-w-md"
            style={{
              // superponer usando margin negativo (ajusta -80 según la altura de PaymentCard)
              marginTop: index === 0 ? 0 : -80,
              // zIndex / elevation para mantener orden visual
              zIndex: cardsData.length + index,
              elevation: cardsData.length + index,
            }}
          >
            <PaymentCard {...card} />
          </View>
        ))}
        {/* padding extra al final para que la última card no quede pegada */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}
