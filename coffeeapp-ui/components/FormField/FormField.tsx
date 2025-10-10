import React from 'react';
import { View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';

type FormFieldProps = {
  label: string;
  value: string;
  onPress?: () => void;
  editable?: boolean;
  isPassword?: boolean;
};

const FormField = ({ label, value, onPress, editable = false, isPassword = false }: FormFieldProps) => {
  const { width, height } = useWindowDimensions();
  const displayValue = isPassword ? '••••••••••••' : value;
  const backgroundColor = editable ? '#FFFFFF' : '#D9D9D9';
  const textColor = editable ? '#4A2505' : '#5E483C';

  const ContainerComponent = onPress ? TouchableOpacity : View;

  return (
    <View className="mb-6">
      <Text className="font-bold text-brown-800 text-lg mb-2">
        {label}
      </Text>
      <ContainerComponent
        onPress={onPress}
        className="px-4 py-3 rounded-xl"
        style={{ 
          backgroundColor,
          height: 48,
          justifyContent: 'center'
        }}
      >
        <Text 
          className="font-medium text-sm"
          style={{ 
            color: textColor,
            fontFamily: 'Inter'
          }}
        >
          {displayValue}
        </Text>
      </ContainerComponent>
    </View>
  );
};

export default FormField;