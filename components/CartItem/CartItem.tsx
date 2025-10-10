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

  const imageSize = isLarge ? 120 : isTablet ? 90 : 70;
  const fontName = isLarge ? 22 : isTablet ? 18 : 13;
  const fontSpec = isLarge ? 18 : isTablet ? 15 : 8;
  const fontPrice = isLarge ? 20 : isTablet ? 17 : 12;
  const padding = isLarge ? 20 : isTablet ? 16 : 5;

  return (
    <View
      className="flex-row bg-white rounded-[20px] mb-3"
      style={{
        padding,
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Imagen */}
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

      {/* Texto */}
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
            flexWrap: 'wrap',
          }}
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

      {/* Basura + Cantidad */}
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
            width={isLarge ? 28 : isTablet ? 24 : 20}
            height={isLarge ? 28 : isTablet ? 24 : 20}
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
