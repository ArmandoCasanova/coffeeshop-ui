import { View, Text } from "react-native";
import { BackButton } from "../BackButton";
import { router } from "expo-router";

type MainPagesHeaderProps = {
  title: string;
  showBackButton?: boolean; 
  backRoute?: string;
  backReplace?: boolean;
};

const MainPagesHeader = ({ title, showBackButton = true, backRoute, backReplace = false }: MainPagesHeaderProps) => {
  return (
    <View className="w-full flex-row justify-center items-center py-4 mb-3">
      
      {showBackButton && (
        <View className="absolute left-3">
          <BackButton route={backRoute} replace={backReplace} />
        </View>
      )}

      <Text className="text-brown-800 font-poppinsBold text-4xl">
        {title}
      </Text>
    </View>
  );
};

export default MainPagesHeader;