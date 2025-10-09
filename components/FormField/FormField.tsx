import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

type FormFieldProps = {
  label: string;
  value: string;
  onPress?: () => void;
  editable?: boolean;
  isPassword?: boolean;
};

const FormField = ({ label, value, onPress, editable = false, isPassword = false }: FormFieldProps) => {
  const displayValue = isPassword ? '••••••••••••' : value;
  const backgroundColor = editable ? '#FFFFFF' : '#D9D9D9';
  const textColor = editable ? '#4A2505' : '#5E483C';

  const ContainerComponent = onPress ? TouchableOpacity : View;

  return (
    <View style={{ width: 342, marginBottom: 33 }}>
      <Text 
        className="font-bold text-brown-800"
        style={{ 
          fontSize: 20,
          lineHeight: 24,
          fontFamily: 'Inter',
          fontWeight: '700',
          color: '#4A2505',
          marginBottom: 8
        }}
      >
        {label}
      </Text>
      <ContainerComponent
        onPress={onPress}
        style={{ 
          backgroundColor,
          height: 48,
          borderRadius: 11,
          paddingHorizontal: 15,
          justifyContent: 'center'
        }}
      >
        <Text 
          className="font-medium"
          style={{ 
            fontSize: 14,
            lineHeight: 16,
            color: textColor,
            fontFamily: 'Inter',
            fontWeight: '500'
          }}
        >
          {displayValue}
        </Text>
      </ContainerComponent>
    </View>
  );
};

export default FormField;