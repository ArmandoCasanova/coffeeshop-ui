import React from "react";
import { View, Text, Image, TouchableOpacity, ImageSourcePropType } from "react-native";

type ProductCardProps = {
  name: string;
  category: string;
  price: number | string;
  image: ImageSourcePropType;
  Icon: React.ComponentType<{ width?: number; height?: number; fill?: string }>; 
  onAdd?: () => void;
  fullWidth?: boolean;
};

export default function ProductCard({
  name,
  category,
  price,
  image,
  Icon,
  onAdd,
  fullWidth = false,
}: ProductCardProps) {
  const cardWidth = fullWidth ? "w-full" : "w-40";

  return (
    <View className={`${cardWidth} bg-white rounded-2xl shadow-md p-2`}>
      <Image
        source={image}
        className="w-full h-36 rounded-xl"
        resizeMode="cover"
      />

      <View className="mt-2 px-1">
        <View style={{ minHeight: 48 }}>
          <Text className="font-poppinsSemiBold text-lg text-black" numberOfLines={2}>
            {name}
          </Text>
        </View>
        <Text className="font-poppinsRegular text-sm text-gray-500">
          {category}
        </Text>

        <View className="flex-row justify-between items-center mt-1">
          <Text className="font-poppinsSemiBold text-xl text-brown-200">
            ${price}
          </Text>

          <TouchableOpacity
            className="bg-brown-200 rounded-xl p-1"
            onPress={onAdd}
          >
            {Icon && <Icon width={30} height={30} fill="white" />}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
