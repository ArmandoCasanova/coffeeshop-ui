import {Text, Image, TouchableOpacity, ImageBackground } from "react-native";
import { IMAGES } from "@/constants/images";

type CategoryButtonProps = {
  image: any;
  label: string;
  onPress: () => void;
};

export default function CategoryButton({ image, label, onPress }: CategoryButtonProps) {
  return (
    <TouchableOpacity
      className="items-center"
      activeOpacity={0.8}
      onPress={onPress}
    >
      <ImageBackground
        source={IMAGES.CATEGORY_BACKGROUND}
        className="w-28 h-28 items-center justify-center"
        resizeMode="contain"
      >
        <Image
          source={image}
          style={{ width: 80, height: 80 }}
          resizeMode="contain"
        />
      </ImageBackground>

      <Text className="mt-[-10px] font-poppinsBlack text-sm text-brown-800">
        {label}
      </Text>
    </TouchableOpacity>
  );
}
