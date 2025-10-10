import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

type QuantitySelectorProps = {
  initialQuantity?: number;
  onQuantityChange: (quantity: number) => void;
};

export function QuantitySelector({ initialQuantity = 1, onQuantityChange }: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState(initialQuantity);

  const handleIncrement = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    onQuantityChange(newQuantity);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      onQuantityChange(newQuantity);
    }
  };

  return (
    <View className="flex-row items-center justify-between border border-brown-300 rounded-full px-2 py-1" style={{ minWidth: 100 }}>
      <TouchableOpacity onPress={handleDecrement} className="w-8 h-8 items-center justify-center">
        <Text className="text-brown-300 text-xl font-poppinsBold">-</Text>
      </TouchableOpacity>
      <Text className="text-brown-800 font-poppinsBold text-base mx-1">{quantity}</Text>
      <TouchableOpacity onPress={handleIncrement} className="w-8 h-8 items-center justify-center">
        <Text className="text-brown-300 text-xl font-poppinsBold">+</Text>
      </TouchableOpacity>
    </View>
  );
}
