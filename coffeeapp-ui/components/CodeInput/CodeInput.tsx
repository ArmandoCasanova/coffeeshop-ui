import { RefObject } from "react";
import {
  Platform,
  TextInput,
  View,
  ImageSourcePropType,
} from "react-native";

type TCodeInput = {
  inputRef: React.RefObject<import("react-native").TextInput | null>
  value: string;
  onChange: (value: string) => void;
  isFocused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  inputSize: string;
  focusedBgColor?: string;
  unfocusedBgColor?: string;
  focusedTextColor?: string;
  unfocusedTextColor?: string;
  placeholderColor?: string;
  borderColor?: string;
  imageSource?: ImageSourcePropType;
  imageStyle?: object;
};

const PLACEHOLDER = "0";

const CodeInput = ({
  inputRef,
  value,
  onChange,
  isFocused,
  onFocus,
  onBlur,
  inputSize,
  focusedBgColor = "bg-brown-200",
  unfocusedBgColor = "bg-white",
  focusedTextColor = "text-white",
  unfocusedTextColor = "text-brown-800",
  placeholderColor = "#C9C7C5",
  borderColor = "border-brown-300",
}: TCodeInput) => (
  <View
    className={`${inputSize} rounded-[40px] mx-1 mt-4 relative overflow-hidden`}
  >
    <TextInput
      ref={inputRef}
      className={`
        w-full h-full text-center text-5xl p-1 font-UrbanistExtraBold 
        ${
          isFocused
            ? `${focusedBgColor} ${focusedTextColor}`
            : `${unfocusedBgColor} ${unfocusedTextColor}`
        }`}
      placeholderTextColor={placeholderColor}
      placeholder={PLACEHOLDER}
      multiline={true}
      style={{
        ...Platform.select({
          ios: {
            paddingTop: 30,
          },
          android: {
            lineHeight: 64,
            paddingVertical: 20,
          },
        }),
      }}
      keyboardType="numeric"
      maxLength={1}
      value={value}
      onChangeText={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
    />
  </View>
);

export default CodeInput;