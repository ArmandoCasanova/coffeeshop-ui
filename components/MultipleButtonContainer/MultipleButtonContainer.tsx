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
    <View className="bg-white rounded-2xl">
      {buttons.map((button, index) => {
        const ContainerComponent = button.onPress ? TouchableOpacity : View;
        
        return (
          <ContainerComponent
            key={button.id}
            testID={button.id}
            onPress={button.onPress}
            className="flex-row items-center"
            style={{ 
              paddingHorizontal: 17,
              paddingVertical: 16,
              borderBottomWidth: index < buttons.length - 1 ? 1 : 0,
              borderBottomColor: '#Ffffff',
            }}
          >
            <View 
              className="mr-4 items-center justify-center"
              style={{ width: 32, height: 30 }}
            >
              {button.icon}
            </View>
            <Text className="font-poppinsBold text-brown-800 flex-1 text-lg">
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