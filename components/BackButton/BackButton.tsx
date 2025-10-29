
import { View, TouchableOpacity } from "react-native";
import React from "react";
import { Icon } from "@/constants/images";
import { useRouter } from 'expo-router';

type TBackButton = {
  onPress?: () => void | Promise<void>;
  color?: 'black' | 'white';
  route?: string;
  replace?: boolean;
};

const BackButton = ({ onPress, color = 'black', route, replace }: TBackButton) => {
  const router = useRouter();
  const handlePress = async () => {
    if (onPress) {
      await onPress();
      return;
    }
    if (route) {
      if (replace) {
        router.replace(route as any);
      } else {
        router.push(route as any);
      }
      return;
    }
    if (typeof router.canGoBack === 'function' && router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(mainpages)/home');
    }
  };
  return (
    <TouchableOpacity className="flex flex-row justify-start" onPress={handlePress}>
      <View
        style={{ width: 55, height: 55 }}
        className="items-center justify-center rounded-full"
      >
        <Icon.BackButton width={35} height={35} fill={color === 'white' ? '#fff' : '#4A2505'} />
      </View>
    </TouchableOpacity>
  );
};

export default BackButton;
