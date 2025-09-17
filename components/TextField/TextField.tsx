import React, { useState } from 'react';
import { TextInput, View, Text, TouchableOpacity } from 'react-native';


import Icon from 'react-native-vector-icons/Feather';

interface TextFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

const TextField: React.FC<TextFieldProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = secureTextEntry;

  return (
    <View className="w-full mb-4">
      <Text className="ml-7 mb-1 text-xs font-poppinsRegular text-black-65">{label}</Text>
      <View className="relative">
        <TextInput
          className="bg-white rounded-xl px-6 py-3 text-base text-black w-full"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#A8A8A8"
          secureTextEntry={isPassword && (showPassword ? false : true)}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
        />
        {isPassword && (
          <TouchableOpacity
            style={{ position: 'absolute', right: 12, top: '50%', marginTop: -11, padding: 2, backgroundColor: 'transparent', zIndex: 2 }}
            onPress={() => setShowPassword((prev) => !prev)}
            accessibilityLabel={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Icon
              name={showPassword ? 'eye' : 'eye-off'}
              size={22}
              color="#9C6C44"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default TextField;
