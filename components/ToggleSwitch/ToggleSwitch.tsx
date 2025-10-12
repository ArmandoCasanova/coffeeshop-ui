import React, { useState } from 'react';
import { View, TouchableOpacity, Animated, useWindowDimensions } from 'react-native';

type ToggleSwitchProps = {
  initialValue?: boolean;
  onToggle?: (value: boolean) => void;
};

const ToggleSwitch = ({ initialValue = false, onToggle }: ToggleSwitchProps) => {
  const [isEnabled, setIsEnabled] = useState(initialValue);
  const [toggleAnimation] = useState(new Animated.Value(initialValue ? 1 : 0));
  const { width } = useWindowDimensions();

  const toggleSwitch = () => {
    const newValue = !isEnabled;
    setIsEnabled(newValue);
    onToggle?.(newValue);

    Animated.timing(toggleAnimation, {
      toValue: newValue ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const translateX = toggleAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [3, width * 0.075], 
  });

  return (
    <TouchableOpacity
      onPress={toggleSwitch}
      activeOpacity={0.8}
      className="justify-center"
      style={{
        width: width * 0.12, 
        height: width * 0.06, 
      }}
    >
      <View 
        className={`rounded-full justify-center ${isEnabled ? 'bg-brown-300' : 'bg-gray-300'}`}
        style={{
          width: width * 0.12,
          height: width * 0.06,
        }}
      >
        <Animated.View
          className="bg-white rounded-full shadow-sm"
          style={{
            width: width * 0.047, 
            height: width * 0.047,
            transform: [{ translateX }],
          }}
        />
      </View>
    </TouchableOpacity>
  );
};

export default ToggleSwitch;