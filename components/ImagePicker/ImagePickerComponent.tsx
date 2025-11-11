import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ActivityIndicator, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ImageUploadService } from '@/services/imageUploadService';
import { Icon } from '@/constants/images';

interface ImagePickerComponentProps {
  currentImageUrl?: string;
  onImageSelected: (imageUrl: string) => void;
  folder?: string;
  label?: string;
  aspectRatio?: [number, number]; 
}

export const ImagePickerComponent: React.FC<ImagePickerComponentProps> = ({
  currentImageUrl,
  onImageSelected,
  folder = 'coffeeshop',
  label = 'Imagen',
  aspectRatio = [1, 1], 
}) => {
  const [imageUri, setImageUri] = useState<string | undefined>(currentImageUrl);
  const [isUploading, setIsUploading] = useState(false);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permisos necesarios',
        'Se necesitan permisos para acceder a la galería de fotos.',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: aspectRatio,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const localUri = result.assets[0].uri;
        setImageUri(localUri);
        await uploadImage(localUri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'No se pudo seleccionar la imagen');
    }
  };

  const uploadImage = async (uri: string) => {
    setIsUploading(true);
    try {
      const uploadResult = await ImageUploadService.uploadImage(uri, folder);
      onImageSelected(uploadResult.url);
      Alert.alert('Éxito', 'Imagen subida correctamente');
    } catch (error: any) {
      console.error('Upload error:', error);
      Alert.alert('Error', error.message || 'No se pudo subir la imagen');
      setImageUri(currentImageUrl); 
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <View className="mb-4">
      <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
        {label}
      </Text>

      <TouchableOpacity
        onPress={pickImage}
        disabled={isUploading}
        className="bg-white rounded-2xl p-4 border-2 border-brown-200 items-center justify-center"
        activeOpacity={0.7}
        style={{ height: 200 }}
      >
        {isUploading ? (
          <View className="items-center justify-center">
            <ActivityIndicator size="large" color="#5E483C" />
            <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
              Subiendo imagen...
            </Text>
          </View>
        ) : imageUri ? (
          <View className="w-full h-full">
            <Image
              source={{ uri: imageUri }}
              className="w-full h-full rounded-xl"
              resizeMode="cover"
            />
            <View className="absolute bottom-2 right-2 bg-brown-600 rounded-full p-2">
              <Icon.AddIcon width={20} height={20} fill="#FFFFFF" />
            </View>
          </View>
        ) : (
          <View className="items-center justify-center">
            <Icon.AddIcon width={48} height={48} fill="#8B7355" />
            <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
              Seleccionar imagen
            </Text>
            <Text className="text-brown-400 font-poppinsRegular text-xs mt-1">
              Toca para elegir desde galería
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {imageUri && !isUploading && (
        <TouchableOpacity
          onPress={() => {
            setImageUri(undefined);
            onImageSelected('');
          }}
          className="mt-2"
        >
          <Text className="text-red-500 font-poppinsMedium text-sm text-center">
            Eliminar imagen
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
