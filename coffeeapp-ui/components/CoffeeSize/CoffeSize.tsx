import React from "react";
import { Text, TouchableOpacity } from "react-native";

type CoffeeSizeProps = {
  size: string;
  selected: boolean;
  onPress: () => void;
  count?: number; 
};

const CoffeeSize = ({ size, selected, onPress, count = 3 }: CoffeeSizeProps) => {  
  const isCompact = count >= 4;

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`rounded-full border items-center justify-center
        ${selected ? "bg-brown-400 border-brown-400" : "bg-gray-100 border-gray-100"}
        ${isCompact ? "w-24 py-2" : "w-28 py-3"}
      `}
    >
      <Text
        className={`font-poppinsMedium ${isCompact ? "text-sm" : "text-md"}
          ${selected ? "text-white" : "text-brown-800"}
        `}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {size}
      </Text>
    </TouchableOpacity>
  );
};

export default CoffeeSize;
