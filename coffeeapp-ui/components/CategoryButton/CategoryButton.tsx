import {Text, Image, TouchableOpacity } from "react-native";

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
      <Image
        source={image}
        className="w-28 h-28 rounded-full"
        resizeMode="cover"
      />

      <Text className="mt-[-10px] font-poppinsBlack text-sm text-brown-800">
        {label}
      </Text>
    </TouchableOpacity>
  );
}
