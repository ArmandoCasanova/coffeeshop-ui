import React from "react";
import { Text, TouchableOpacity } from "react-native";

type OptionButtonProps = {
  option: string;
  selected: boolean;
  onPress: () => void;
  count: number; 
};

const OptionButton = ({ option, selected, onPress, count }: OptionButtonProps) =>{
     const isCompact = count > 4;
    
      return (
        <TouchableOpacity
          onPress={onPress}
          className={`rounded-full border items-center justify-center 
            ${selected ? "bg-brown-400 border-brown-400" : "bg-gray-100 border-gray-100"}
            ${isCompact ? "w-32 py-4" : "w-32 py-3"}
          `}
        >
          <Text
            className={`font-poppinsMedium ${isCompact ? "text-sm" : "text-md"}
              ${selected ? "text-white" : "text-brown-800"}
            `}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {option}
          </Text>
        </TouchableOpacity>
      );
};
export default OptionButton;
