import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  useWindowDimensions,
} from "react-native";

type TMainButton = {
  mainText: string;
  onPress: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

const MainButton = ({
  mainText,
  onPress,
  disabled = false,
  isLoading = false,
  className = "",
  style,
  testID,
}: TMainButton) => {
  const { width } = useWindowDimensions();
  const buttonPadding = width < 390 ? 12 : width < 600 ? 16 : 20;
  const fontSize = width < 390 ? 16 : width < 600 ? 18 : 20;
  const minWidth = width < 390 ? width * 0.7 : width < 600 ? width * 0.8 : 400;
  const maxWidth = width < 900 ? 500 : 700;

  return (
    <View style={{ width: "100%", alignItems: "center" }}>
      <TouchableOpacity
        testID={testID}
        className={`bg-brown-300 rounded-full flex-row items-center justify-center ${
          disabled || isLoading ? '' : ''
        } ${className}`}
        onPress={onPress}
        disabled={disabled || isLoading}
        style={[
          {
            opacity: disabled || isLoading ? 0.7 : 1,
            paddingHorizontal: buttonPadding,
            paddingVertical: buttonPadding * 0.75,
            minWidth,
            maxWidth,
          },
          style,
        ]}
        activeOpacity={0.85}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Text
            className="text-white font-poppinsBold"
            style={{
              fontSize,
              lineHeight: fontSize * 1.4,
              flexGrow: 1,
              flexShrink: 1,
              textAlign: "center",
              opacity: 1,
            }}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {mainText}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default MainButton;
