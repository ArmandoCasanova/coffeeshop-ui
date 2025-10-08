import { View, Text } from "react-native";
import { BackButton } from "../BackButton";
import { router } from "expo-router";

const MainPagesHeader = ({}) => {
  return (
    <View className="w-full flex-row justify-center items-center py-4">
      <View className="absolute left-7">
        <BackButton onPress={() => router.back()} />
      </View>
      <Text className="text-brown-800 font-poppinsBold text-4xl">
        Órdenes
      </Text>
    </View>
  );
};

export default MainPagesHeader;