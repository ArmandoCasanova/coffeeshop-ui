import { View, TouchableOpacity } from "react-native";
import React from "react";
import { Icon } from "@/constants/images";

type TBackButton = {
  onPress: () => void;
  color?: 'black' | 'white';
};

const BackButton = ({ onPress, color = 'black' }: TBackButton) => {
  return (
    <TouchableOpacity className="flex flex-row justify-start" onPress={onPress}>
      <View
        className={
          "p-[5px] items-center justify-center rounded-full"
        }
      >
        <Icon.BackButton width={55} height={55} fill={color === 'white' ? '#fff' : '#000'} />
      </View>
    </TouchableOpacity>
  );
};

export default BackButton;
