import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { QuantitySelector } from '../QuantitySelector';
import { Icon } from '@/constants/images';

type CartItemProps = {
  item: {
    name: string;
    specifications: string;
    price: number;
    image: any; 
    quantity: number;
  };
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

export function CartItem({ item, onQuantityChange, onRemove }: CartItemProps) {
  return (
    <View className="flex-row items-center bg-white p-4 rounded-[20px] mb-3" style={{ height: 90 }}>
      <View className="w-20 h-20 rounded-2xl mr-4 overflow-hidden">
        <Image source={item.image} className="w-full h-full" resizeMode="cover" />
      </View>
      <View className="flex-1">
        <Text className="font-poppinsBold text-brown-800 text-2xl mb-1">{item.name}</Text>
        <Text className="font-poppinsRegular text-brown-300 text-m mb-1">{item.specifications}</Text>
        <Text className="font-poppinsBold text-brown-800 text-xl">$ {item.price.toFixed(1)}</Text>
      </View>
      <View className="items-end justify-between" style={{ height: 70 }}>
        <TouchableOpacity onPress={onRemove}>
          <Icon.Trash width={24} height={24} fill="#9C6C44" />
        </TouchableOpacity>
        <QuantitySelector
          initialQuantity={item.quantity}
          onQuantityChange={onQuantityChange}
        />
      </View>
    </View>
  );
}
