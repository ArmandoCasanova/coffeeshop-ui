import React, { useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import { IMAGES } from "@/constants/images";
import { LinearGradient } from "expo-linear-gradient";

type PaymentCardProps = {
  id?: string;
  name?: string;
  cardNumber?: string; // Cambiado a string para consistencia
  cvv?: string;
  expiryMonth?: string;
  expiryYear?: string;
  isNewCard?: boolean;
};

const PaymentCard = ({
  name = "",
  cardNumber = "",
  expiryMonth = "",
  expiryYear = "",
  cvv = "",
  isNewCard = false,
  id = "00",
}: PaymentCardProps) => {
  const [isCvvFocused, setIsCvvFocused] = useState(false);
  const [cardHolderNameS, setCardHolderNameS] = useState("");
  const [cardNumberS, setCardNumberS] = useState("");
  const [expiryMonthS, setExpiryMonthS] = useState("");
  const [expiryYearS, setExpiryYearS] = useState("");
  const [cvvS, setCvvS] = useState("");
  const yearInputRef = useRef<TextInput>(null);

 
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, ""); 
    return cleaned.match(/.{1,4}/g)?.join(" - ") || "";
  };

  const onDelete = (cardId: any) => {
    console.log("Eliminar tarjeta con id:", cardId);
  };

  return (
    <LinearGradient
      colors={isNewCard ? ["#5C6E58", "#A5B2A0"] : ["#50A078", "#A4CE94"]}
      start={isNewCard ? { x: 0, y: 0 } : { x: 0, y: 1 }}
      end={isNewCard ? { x: 1, y: 1 } : { x: 1, y: 0 }}
      className="rounded-2xl p-4 shadow-lg w-full max-w-md flex-row overflow-hidden"
    >
      <View className="flex-1 pr-3">
        <View className="mb-3">
          <Text className="text-white font-poppinsMedium text-xs mb-1">
            Nombre del Titular
          </Text>
          <TextInput
            className="bg-white/30 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3"
            placeholder="Rodrigo Pérez"
            placeholderTextColor="#E0E0E0"
            value={isNewCard ? cardHolderNameS : name}
            onChangeText={setCardHolderNameS}
            editable={isNewCard}
          />
        </View>

        <View className="mb-3">
          <Text className="text-white font-poppinsMedium text-xs mb-1">
            Número de la Tarjeta
          </Text>
          <TextInput
            className="bg-white/30 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3"
            placeholder="0000 - 0000 - 0000 - 0000"
            placeholderTextColor="#E0E0E0"
            keyboardType="numeric"
            value={formatCardNumber(isNewCard ? cardNumberS : cardNumber)}
            onChangeText={(text) => {
              const cleaned = text.replace(/\D/g, "");
              if (cleaned.length <= 16) {
                setCardNumberS(cleaned);
              }
            }}
            maxLength={25} 
            editable={isNewCard}
          />
        </View>
        
        <View>
          <Text className="text-white font-poppinsMedium text-xs mb-1">
            Fecha de vencimiento
          </Text>
          <View className="flex-row">
            <TextInput
              className="bg-white/30 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3 text-center mr-3 w-[22%]"
              placeholder="MM"
              placeholderTextColor="#E0E0E0"
              keyboardType="numeric"
              maxLength={2}
              value={isNewCard ? expiryMonthS : expiryMonth}
              onChangeText={(text) => {
                setExpiryMonthS(text.replace(/\D/g, ''));
                if (text.length === 2) {
                  yearInputRef.current?.focus();
                }
              }}
              editable={isNewCard}
            />
            <TextInput
              ref={yearInputRef}
              className="bg-white/30 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3 text-center w-[22%]"
              placeholder="AA"
              placeholderTextColor="#E0E0E0"
              keyboardType="numeric"
              maxLength={2}
              value={isNewCard ? expiryYearS : expiryYear}
              onChangeText={(text) => setExpiryYearS(text.replace(/\D/g, ''))}
              editable={isNewCard}
            />
          </View>
        </View>
      </View>

      {/* -- Columna Derecha -- */}
      <View className="w-20 justify-between items-end">
        <TouchableOpacity onPress={() => onDelete(id)} disabled={isNewCard}>
          <Text className={`font-poppinsMedium text-sm mb-2 text-white`}>
            Eliminar
          </Text>
        </TouchableOpacity>
        <Image
          source={IMAGES.Logo}
          className="w-16 h-16"
          resizeMode="contain"
        />
        <View className="w-full">
          <Text className="text-white/80 font-poppinsRegular text-xs text-right mb-1">
            CVV
          </Text>
          <TextInput
            className="bg-white/20 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3 w-full text-center"
            placeholder="***"
            placeholderTextColor="#E0E0E0"
            keyboardType="numeric"
            secureTextEntry={!isCvvFocused}
            onBlur={() => setIsCvvFocused(false)}
            onFocus={() => setIsCvvFocused(true)}
            editable={isNewCard}
            maxLength={3}
            value={isNewCard ? cvvS : cvv}
            onChangeText={(text) => setCvvS(text.replace(/\D/g, ''))}
          />
        </View>
      </View>
    </LinearGradient>
  );
};

export default PaymentCard;