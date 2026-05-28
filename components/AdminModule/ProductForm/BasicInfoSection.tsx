import React from 'react';
import { View, Text, TextInput, Switch } from 'react-native';
import { ImagePickerComponent } from '@/components/ImagePicker/ImagePickerComponent';

interface BasicInfoSectionProps {
  name: string;
  setName: (value: string) => void;
  description: string;
  setDescription: (value: string) => void;
  basePrice: string;
  setBasePrice: (value: string) => void;
  imageUrl: string;
  setImageUrl: (value: string) => void;
  isAvailable: boolean;
  setIsAvailable: (value: boolean) => void;
}

export const BasicInfoSection: React.FC<BasicInfoSectionProps> = ({
  name,
  setName,
  description,
  setDescription,
  basePrice,
  setBasePrice,
  imageUrl,
  setImageUrl,
  isAvailable,
  setIsAvailable,
}) => {
  return (
    <View className="bg-white rounded-3xl p-6 shadow-sm mb-4">
      <Text 
        className="text-brown-800 font-poppinsBold mb-4"
        style={{ fontSize: 18, flexWrap: 'wrap' }}
      >
        📝 Información Básica
      </Text>

      <View className="mb-4">
        <Text 
          className="text-brown-800 font-poppinsSemiBold mb-2"
          style={{ fontSize: 13, flexWrap: 'wrap' }}
        >
          Nombre *
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ej: Caramel Frappé"
          className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
          placeholderTextColor="#A89584"
        />
      </View>

      <View className="mb-4">
        <Text 
          className="text-brown-800 font-poppinsSemiBold mb-2"
          style={{ fontSize: 13, flexWrap: 'wrap' }}
        >
          Descripción
        </Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Descripción del producto"
          multiline
          numberOfLines={3}
          className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
          placeholderTextColor="#A89584"
          style={{ minHeight: 80, textAlignVertical: 'top' }}
        />
      </View>

      <View className="mb-4">
        <Text 
          className="text-brown-800 font-poppinsSemiBold mb-2"
          style={{ fontSize: 13, flexWrap: 'wrap' }}
        >
          Precio Base * ($)
        </Text>
        <TextInput
          value={basePrice}
          onChangeText={setBasePrice}
          placeholder="0.00"
          keyboardType="decimal-pad"
          className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
          placeholderTextColor="#A89584"
        />
      </View>

      <View className="mb-4">
        <Text 
          className="text-brown-800 font-poppinsSemiBold mb-2"
          style={{ fontSize: 13, flexWrap: 'wrap' }}
          numberOfLines={2}
        >
          Imagen del Producto * (Cuadrada)
        </Text>
        <ImagePickerComponent
          currentImageUrl={imageUrl}
          onImageSelected={setImageUrl}
          aspectRatio={[1, 1]}
        />
      </View>

      <View className="flex-row items-center justify-between mb-2 flex-wrap">
        <Text 
          className="text-brown-800 font-poppinsSemiBold flex-1 mr-3"
          style={{ fontSize: 13, flexWrap: 'wrap' }}
          numberOfLines={2}
        >
          Disponible para Venta
        </Text>
        <Switch
          value={isAvailable}
          onValueChange={setIsAvailable}
          trackColor={{ false: '#D4C4B0', true: '#8B7355' }}
          thumbColor={isAvailable ? '#5E483C' : '#f4f3f4'}
        />
      </View>
    </View>
  );
};
