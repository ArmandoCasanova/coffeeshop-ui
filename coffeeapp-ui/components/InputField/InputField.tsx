import { useState } from "react";
import { Controller, UseControllerReturn } from "react-hook-form";
import {
  ImageSourcePropType,
  Pressable,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardTypeOptions,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { tw } from "nativewind";

type TInputField = {
  name: string;
  label: string;
  placeholder: string;
  control: any;
  required: boolean;
  isPassword?: boolean;
  iconSrc?: ImageSourcePropType;
  keyboardType?: KeyboardTypeOptions;
  maxLength?: number;
  placeholderTextColor?: string;
  inputStyle?: any;
  onFocus?: () => void;
  onBlur?: () => void;
};

const InputField = ({
  name,
  label,
  placeholder,
  control,
  iconSrc,
  required,
  isPassword = false,
  keyboardType,
  maxLength,
  placeholderTextColor = "#A8A8A8",
  inputStyle,
  onFocus,
  onBlur,
}: TInputField) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Pressable>
      <View className="w-full mb-4">
        <Controller
          control={control}
          name={name}
          render={({
            field: { onChange: fieldOnChange, value: fieldValue, ref },
            fieldState,
          }: UseControllerReturn) => {
            const errorExists = Boolean(fieldState.error?.message);
            const errorMessage = fieldState.error?.message || "";
            return (
              <>
                {label ? (
                  <Text className="ml-7 mb-1 text-xs font-poppinsRegular text-black/65">
                    {label}
                  </Text>
                ) : null}
                <View className="relative">
                  <TextInput
                    key={name}
                    onChangeText={fieldOnChange}
                    value={fieldValue}
                    className={`bg-white rounded-2xl px-3 py-2 text-lg text-black w-full font-poppinsRegular border-0 min-h-[48px] ${errorExists ? "border-[#fb190075] border-[1.5px]" : ""} ${isFocused ? "border-[#E0E3CF] border-[1.5px]" : ""}`}
                    style={inputStyle}
                    placeholder={placeholder?.slice(0, 18)}
                    placeholderTextColor={placeholderTextColor}
                    secureTextEntry={isPassword && !showPassword}
                    selectionColor="#9BB168"
                    clearTextOnFocus={false}
                    autoComplete="off"
                    onFocus={() => {
                      setIsFocused(true);
                      onFocus?.();
                    }}
                    onBlur={() => {
                      setIsFocused(false);
                      onBlur?.();
                    }}
                    blurOnSubmit={false}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    multiline={false}
                    numberOfLines={1}
                  />
                  {isPassword && (
                    <TouchableOpacity
                      className="absolute right-3 top-1/2 -mt-[11px] p-0.5 bg-transparent z-20"
                      onPress={() => setShowPassword(!showPassword)}
                      accessibilityLabel={
                        showPassword
                          ? "Ocultar contraseña"
                          : "Mostrar contraseña"
                      }
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <Feather
                        name={showPassword ? "eye" : "eye-off"}
                        size={20}
                        color="#9C6C44"
                      />
                    </TouchableOpacity>
                  )}
                </View>
                {errorExists && (
                  <Text className="text-[#fb1900] text-xs mt-1 pl-7">
                    {errorMessage}
                  </Text>
                )}
              </>
            );
          }}
        />
      </View>
    </Pressable>
  );
};

export default InputField;
