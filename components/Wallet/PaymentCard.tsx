import React, { useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import { Icon, IMAGES } from "@/constants/images";
import { LinearGradient } from "expo-linear-gradient";
import { useSnackbar } from "@/hooks/useSnackbar";

export type NewCardData = {
  name: string;
  cardNumber: string;
  cvv: string;
  expiryMonth: string;
  expiryYear: string;
};

type PaymentCardProps = {
  id?: string;
  name?: string;
  cardNumber?: string;
  cvv?: string;
  expiryMonth?: string;
  expiryYear?: string;
  isNewCard?: boolean;
  cardColor?: string[];
  onSave?: (newCard: NewCardData) => void;
  onDelete?: (id: string) => void;
};

const CARD_NUMBER_LENGTH = 16;
const EXPIRY_DATE_LENGTH = 2;
const CVV_LENGTH = 3;

const PaymentCard = ({
  name = "",
  cardNumber = "",
  expiryMonth = "",
  expiryYear = "",
  cvv = "",
  isNewCard = false,
  id = "00",
  cardColor,
  onSave,
  onDelete,
}: PaymentCardProps) => {
  const [isCvvFocused, setIsCvvFocused] = useState(false);
  const [cardHolderNameS, setCardHolderNameS] = useState("");
  const [cardNumberS, setCardNumberS] = useState("");
  const [expiryMonthS, setExpiryMonthS] = useState("");
  const [expiryYearS, setExpiryYearS] = useState("");
  const [cvvS, setCvvS] = useState("");
  const yearInputRef = useRef<TextInput>(null);



  const [errors, setErrors] = useState<{ [key: string]: string | null }>({});

  const { showSnackbar } = useSnackbar();
  const backgroundColor: [string, string] = cardColor && cardColor.length >= 2
    ? [cardColor[0], cardColor[1]]
    : ["#50A078", "#A4CE94"];

  const validateFields = () => {
    const newErrors: { [key: string]: string | null } = {};

    if (!cardHolderNameS.trim()) {
      newErrors.name = "El nombre es requerido";
    }
    if (cardNumberS.length !== CARD_NUMBER_LENGTH) {
      newErrors.cardNumber = `Se requieren ${CARD_NUMBER_LENGTH} dígitos`;
    }
    if (expiryMonthS.length !== EXPIRY_DATE_LENGTH) {
      newErrors.expiryMonth = "Mes inválido";
    } else {
      const month = parseInt(expiryMonthS, 10);
      if (isNaN(month) || month < 1 || month > 12) {
        newErrors.expiryMonth = "Mes debe ser entre 01 y 12";
      }
    }
    if (expiryYearS.length !== EXPIRY_DATE_LENGTH) {
      newErrors.expiryYear = "Año inválido";
    }
    if (cvvS.length !== CVV_LENGTH) {
      newErrors.cvv = `Se requieren ${CVV_LENGTH} dígitos`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveChanges = () => {
    const isValid = validateFields();

    if (!isValid) {
      showSnackbar({
        type: "error",
        message: "Por favor, corrige los campos marcados en rojo",
      });
      return;
    }

    if (onSave) {
      onSave({
        name: cardHolderNameS,
        cardNumber: cardNumberS,
        expiryMonth: expiryMonthS,
        expiryYear: expiryYearS,
        cvv: cvvS,
      });
    }
  };

  const handleInputChange = (field: string, value: string, setter: (val: string) => void) => {
    setter(value);
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    return cleaned.match(/.{1,4}/g)?.join(" - ") || "";
  };

  return (
    <View className="w-full">
      <LinearGradient
        colors={backgroundColor}
        start={isNewCard ? { x: 0, y: 0 } : { x: 0, y: 1 }}
        end={isNewCard ? { x: 1, y: 1 } : { x: 1, y: 0 }}
        className="rounded-2xl p-4 shadow-lg w-full max-w-md flex-row overflow-hidden"
      >
        <View className="flex-1 pr-3">
          <View className="mb-2">
            <Text className="text-white font-poppinsMedium text-xs mb-1">Nombre del Titular</Text>
            <TextInput
              className={`bg-white/30 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3 ${errors.name ? 'border-2 border-red-400' : 'border-2 border-transparent'}`}
              placeholder="Rodrigo Pérez"
              placeholderTextColor="#E0E0E0"
              value={isNewCard ? cardHolderNameS : name}
              onChangeText={(text) => handleInputChange('name', text, setCardHolderNameS)}
              editable={isNewCard}
            />
            {errors.name && <Text className="text-red-300 text-xs mt-1">{errors.name}</Text>}
          </View>
          <View className="mb-2">
            <Text className="text-white font-poppinsMedium text-xs mb-1">Número de la Tarjeta</Text>
            <TextInput
              className={`bg-white/30 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3 ${errors.cardNumber ? 'border-2 border-red-400' : 'border-2 border-transparent'}`}
              placeholder="0000 - 0000 - 0000 - 0000"
              placeholderTextColor="#E0E0E0"
              keyboardType="numeric"
              value={
                isNewCard
                  ? formatCardNumber(cardNumberS)
                  : cardNumber 
              }
              onChangeText={(text) => {
                const cleaned = text.replace(/\D/g, "");
                if (cleaned.length <= CARD_NUMBER_LENGTH) {
                  handleInputChange('cardNumber', cleaned, setCardNumberS)
                }
              }}
              maxLength={22 + 3}
              editable={isNewCard}
            />
            {errors.cardNumber && <Text className="text-red-300 text-xs mt-1">{errors.cardNumber}</Text>}
          </View>
          <View>
            <Text className="text-white font-poppinsMedium text-xs mb-1">Fecha de vencimiento</Text>
            <View className="flex-row items-start">
              <View className="w-[25%] mr-3">
                <TextInput
                  className={`bg-white/30 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3 text-center ${errors.expiryMonth ? 'border-2 border-red-400' : 'border-2 border-transparent'}`}
                  placeholder="MM"
                  placeholderTextColor="#E0E0E0"
                  keyboardType="numeric"
                  maxLength={EXPIRY_DATE_LENGTH}
                  value={isNewCard ? expiryMonthS : expiryMonth}
                  onChangeText={(text) => {
                    const cleaned = text.replace(/\D/g, "");
                    handleInputChange('expiryMonth', cleaned, setExpiryMonthS);
                    if (cleaned.length === EXPIRY_DATE_LENGTH) {
                      yearInputRef.current?.focus();
                    }
                  }}
                  editable={isNewCard}
                />
                {errors.expiryMonth && <Text className="text-red-300 text-xs mt-1">{errors.expiryMonth}</Text>}
              </View>
              <View className="w-[25%]">
                <TextInput
                  ref={yearInputRef}
                  className={`bg-white/30 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3 text-center ${errors.expiryYear ? 'border-2 border-red-400' : 'border-2 border-transparent'}`}
                  placeholder="AA"
                  placeholderTextColor="#E0E0E0"
                  keyboardType="numeric"
                  maxLength={EXPIRY_DATE_LENGTH}
                  value={isNewCard ? expiryYearS : expiryYear}
                  onChangeText={(text) => handleInputChange('expiryYear', text.replace(/\D/g, ""), setExpiryYearS)}
                  editable={isNewCard}
                />
                {errors.expiryYear && <Text className="text-red-300 text-xs mt-1">{errors.expiryYear}</Text>}
              </View>
            </View>
          </View>
        </View>
        <View className="w-20 justify-between items-end">
          <TouchableOpacity onPress={() => onDelete && onDelete(id)} disabled={isNewCard}>
            <Text className={`font-poppinsMedium text-sm mb-2 ${isNewCard ? 'text-gray-400/70' : 'text-white'}`}>
              Eliminar
            </Text>
          </TouchableOpacity>
          <Image
            source={IMAGES.Logo}
            className="w-16 h-16"
            resizeMode="contain"
          />
          <View className="w-full">
            <Text className="text-white/80 font-poppinsRegular text-xs text-right mb-1">CVV</Text>
            <TextInput
              className={`bg-white/20 rounded-lg text-white font-poppinsRegular text-sm py-2 px-3 w-full text-center ${errors.cvv ? 'border-2 border-red-400' : 'border-2 border-transparent'}`}
              placeholder="***"
              placeholderTextColor="#E0E0E0"
              keyboardType="numeric"
              secureTextEntry={!isCvvFocused}
              onBlur={() => setIsCvvFocused(false)}
              onFocus={() => setIsCvvFocused(true)}
              editable={isNewCard}
              maxLength={CVV_LENGTH}
              value={isNewCard ? cvvS : cvv}
              onChangeText={(text) => handleInputChange('cvv', text.replace(/\D/g, ""), setCvvS)}
            />
            {errors.cvv && <Text className="text-red-300 text-xs mt-1 text-center">{errors.cvv}</Text>}
          </View>
        </View>
      </LinearGradient>
      {isNewCard && (
        <TouchableOpacity
          className="flex-row px-6 mt-3 h-[65px]  items-center justify-center rounded-full self-center bg-cream-100"
          onPress={handleSaveChanges}
        >
          <Icon.AddIcon width={45} height={45} />
          <Text className=" font-poppinsBold text-xl">Agregar Tarjeta</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default PaymentCard;