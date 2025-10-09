import React from 'react';
import { View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';

export interface ButtonItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  onPress?: () => void;
  rightComponent?: React.ReactNode; 
}

type MultipleButtonContainerProps = {
  buttons: ButtonItem[];
};

const MultipleButtonContainer = ({ buttons }: MultipleButtonContainerProps) => {
  const { width } = useWindowDimensions();

  return (
    <View className="bg-white rounded-2xl mx-6">
      {buttons.map((button, index) => {
        const ContainerComponent = button.onPress ? TouchableOpacity : View;
        
        return (
          <ContainerComponent
            key={button.id}
            onPress={button.onPress}
            className="flex-row items-center px-4 py-4"
            style={{ 
              borderBottomWidth: index < buttons.length - 1 ? 1 : 0,
              borderBottomColor: '#F3F4F6'
            }}
          >
            <View className="w-8 h-8 mr-4 items-center justify-center">
              {button.icon}
            </View>
            <Text 
              className="font-poppinsBold text-brown-800 flex-1"
              numberOfLines={2}
              adjustsFontSizeToFit={true}
              minimumFontScale={0.9}
              style={{ 
                fontSize: width * 0.048,
                lineHeight: width * 0.058
              }}
            >
              {button.title}
            </Text>
            {button.rightComponent && (
              <View className="ml-2">
                {button.rightComponent}
              </View>
            )}
          </ContainerComponent>
        );
      })}
    </View>
  );
};

export default MultipleButtonContainer;