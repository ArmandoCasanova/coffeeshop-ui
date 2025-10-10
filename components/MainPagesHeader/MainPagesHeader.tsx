import { View, Text } from "react-native";
import { BackButton } from "../BackButton";
import { router } from "expo-router";

type MainPagesHeaderProps = {
  title: string;
  showBackButton?: boolean; 
};

const MainPagesHeader = ({ title, showBackButton = true }: MainPagesHeaderProps) => {
  return (
    <View className="w-full flex-row justify-center items-center py-4 mb-3">
      
      {showBackButton && (
        <View className="absolute left-3">
          <BackButton onPress={() => router.back()} />
        </View>
      )}

      <Text className="text-brown-800 font-poppinsBold text-4xl">
        {title}
      </Text>
    </View>
  );
};

export default MainPagesHeader;