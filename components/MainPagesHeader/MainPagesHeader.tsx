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
    <View className="w-full px-3 py-4 mb-3">
      <View className="flex-row items-center justify-between">
        {showBackButton && (
          <View className="mr-3">
            <BackButton route={backRoute} replace={backReplace} />
          </View>
        )}

        <View className="flex-1 items-center" style={{ paddingRight: showBackButton ? 40 : 0 }}>
          <Text 
            className="text-brown-800 font-poppinsBold text-center"
            style={{ fontSize: 28, flexWrap: 'wrap' }}
            numberOfLines={2}
            adjustsFontSizeToFit
          >
            {title}
          </Text>
        </View>

        {showBackButton && <View style={{ width: 40 }} />}
      </View>
    </View>
  );
};

export default MainPagesHeader;