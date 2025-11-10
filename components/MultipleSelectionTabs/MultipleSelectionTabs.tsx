import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

type Option = {
  label: string;
  value: string;
};

type MultipleSelectionTabsProps = {
  options: Option[];
  onSelectionChange: (value: string) => void;
  value?: string;
};

export function MultipleSelectionTabs({ options, onSelectionChange, value }: MultipleSelectionTabsProps) {
  const [selectedValue, setSelectedValue] = useState(value ?? options[0].value);

  React.useEffect(() => {
    if (value !== undefined && value !== selectedValue) {
      setSelectedValue(value);
    }
  }, [value, selectedValue]);

  const handlePress = (val: string) => {
    setSelectedValue(val);
    onSelectionChange(val);
  };

  return (
    <View className="flex-row bg-brown-200 rounded-full p-1">
      {options.map((option) => {
        const isSelected = selectedValue === option.value;
        return (
          <TouchableOpacity
            key={option.value}
            className={`flex-1 py-2  m-0.5 items-center justify-center rounded-full ${isSelected ? 'bg-brown-600' : ''}`}
            onPress={() => handlePress(option.value)}
          >
            <Text
              className={`font-poppinsBold text-base ${isSelected ? 'text-white' : 'text-brown-600'}`}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
