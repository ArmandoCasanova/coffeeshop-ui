import React from 'react';
import { View, Text, useWindowDimensions } from 'react-native';

type AvatarProps = {
  name: string;
  size?: number;
};

const Avatar = ({ name, size }: AvatarProps) => {
  const getInitials = (fullName: string) => {
    const names = fullName.trim().split(' ');
    if (names.length === 0) return '';
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return names[0].charAt(0).toUpperCase() + names[names.length - 1].charAt(0).toUpperCase();
  };

  const avatarSize = size || 70;

  return (
    <View 
      className="rounded-full items-center justify-center"
      style={{ 
        width: avatarSize,
        height: avatarSize,
        backgroundColor: '#A5B2A0'
      }}
    >
      <Text 
        className="font-poppinsSemiBold text-white"
        style={{ 
          fontSize: 32,
          lineHeight: 35,
          fontFamily: 'Poppins',
          fontWeight: '600',
          color: '#FFFFFF',
          textAlign: 'center',
          textAlignVertical: 'center',
          includeFontPadding: false,
          marginTop: 10
        }}
      >
        {getInitials(name)}
      </Text>
    </View>
  );
};

export default Avatar;