import React from 'react';
import { View, Text, TextInput } from 'react-native';

type SimpleInputFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
};

const SimpleInputField = ({ 
  label, 
  value, 
  onChangeText, 
  placeholder,
  secureTextEntry = false 
}: SimpleInputFieldProps) => {
  return (
    <View className="mb-4">
      <Text 
        className="font-medium text-brown-800 mb-2"
        style={{ 
          fontSize: 16,
          lineHeight: 20,
          fontFamily: 'Inter',
          color: '#4A2505'
        }}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#A8A8A8"
        secureTextEntry={secureTextEntry}
        className="bg-white px-4 py-3 rounded-xl border border-gray-200"
        style={{ 
          fontSize: 14,
          fontFamily: 'Inter',
          height: 48,
          lineHeight: 16
        }}
      />
    </View>
  );
};

export default SimpleInputField;