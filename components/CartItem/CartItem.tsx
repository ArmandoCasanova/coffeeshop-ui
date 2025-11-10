import React from 'react';
import { View, Text, Image, TouchableOpacity, useWindowDimensions } from 'react-native';
import { QuantitySelector } from '../QuantitySelector';
import { Icon } from '@/constants/images';

type CartItemProps = {
  item: {
    name: string;
    specifications: string;
    price: number;
    image: any;
    quantity: number;
  };
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

export function CartItem({ item, onQuantityChange, onRemove }: CartItemProps) {
  const { width } = useWindowDimensions();

  const isTablet = width > 768;
  const isLarge = width > 1024;

  const imageSize = isLarge ? 140 : isTablet ? 100 : 80;
  const fontName = isLarge ? 22 : isTablet ? 18 : 16;
  const fontSpec = isLarge ? 18 : isTablet ? 15 : 13;
  const fontPrice = isLarge ? 20 : isTablet ? 17 : 14;
  const padding = isLarge ? 20 : isTablet ? 16 : 12;

  return (
    <View
      className="flex-row bg-white rounded-[20px] mb-3"
      style={{
        padding,
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Image
        source={item.image}
        style={{
          width: imageSize,
          height: imageSize,
          borderRadius: 16,
          marginRight: 12,
        }}
        resizeMode="cover"
      />

      <View style={{ flex: 1, minWidth: 0 }}>
        <Text
          className="font-poppinsBold text-brown-800"
          style={{
            fontSize: fontName,
            marginBottom: 2,
            flexShrink: 1,
            flexWrap: 'wrap',
          }}
        >
          {item.name}
        </Text>

        <Text
          className="font-poppinsRegular text-brown-300"
          style={{
            fontSize: fontSpec,
            marginBottom: 4,
            flexShrink: 1,
          }}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {item.specifications || 'Sin especificaciones'}
        </Text>

        <Text
          className="font-poppinsBold text-brown-800"
          style={{ fontSize: fontPrice }}
        >
          $ {item.price.toFixed(1)}
        </Text>
      </View>

      <View
        style={{
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          height: imageSize - 10,
          marginLeft: 6,
        }}
      >
        <TouchableOpacity onPress={onRemove}>
            <Icon.Trash
              width={isLarge ? 32 : isTablet ? 28 : 24}
              height={isLarge ? 32 : isTablet ? 28 : 24}
              fill="#9C6C44"
            />
        </TouchableOpacity>

        <QuantitySelector
          initialQuantity={item.quantity}
          onQuantityChange={onQuantityChange}
        />
      </View>
    </View>
  );
}
