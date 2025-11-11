import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { ImagePickerComponent } from '@/components/ImagePicker';
import { ProductAdminService } from '@/services/productAdminService';
import { ProductCreateRequest, ProductUpdateRequest } from '@/models/Admin';
import { useSnackbar } from '@/hooks/useSnackbar';
import { MainButton } from '@/components/MainButton';

export default function ProductFormScreen() {
  const { id } = useLocalSearchParams();
  const isEditing = !!id;
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    base_price: '',
    image_url: '',
    is_available: true,
  });

  // Load product data if editing
  const { data: productData, isLoading: isLoadingProduct } = useQuery({
    queryKey: ['product', id],
    queryFn: () => ProductAdminService.getProduct(id as string),
    enabled: isEditing,
  });

  useEffect(() => {
    if (productData && isEditing) {
      setFormData({
        name: productData.name,
        description: productData.description || '',
        base_price: productData.base_price.toString(),
        image_url: productData.image_url,
        is_available: productData.is_available,
      });
    }
  }, [productData, isEditing]);

  const createMutation = useMutation({
    mutationFn: (data: ProductCreateRequest) =>
      ProductAdminService.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      showSnackbar({
        message: 'Producto creado correctamente',
        type: 'success',
      });
      router.back();
    },
    onError: (error: any) => {
      Alert.alert('Error', error.message || 'No se pudo crear el producto');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: ProductUpdateRequest;
    }) => ProductAdminService.updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      queryClient.invalidateQueries({ queryKey: ['product', id] });
      showSnackbar({
        message: 'Producto actualizado correctamente',
        type: 'success',
      });
      router.back();
    },
    onError: (error: any) => {
      Alert.alert('Error', error.message || 'No se pudo actualizar el producto');
    },
  });

  const handleSubmit = () => {
    // Validation
    if (!formData.name.trim()) {
      Alert.alert('Error', 'El nombre del producto es obligatorio');
      return;
    }

    if (!formData.base_price || isNaN(Number(formData.base_price))) {
      Alert.alert('Error', 'El precio debe ser un número válido');
      return;
    }

    if (Number(formData.base_price) <= 0) {
      Alert.alert('Error', 'El precio debe ser mayor a 0');
      return;
    }

    if (!formData.image_url) {
      Alert.alert('Error', 'Debes seleccionar una imagen');
      return;
    }

    const productData = {
      name: formData.name.trim(),
      description: formData.description.trim() || undefined,
      base_price: Number(formData.base_price),
      image_url: formData.image_url,
      is_available: formData.is_available,
      category_info_json: {}, // Simplified for now
      customization_details_json: {}, // Simplified for now
    };

    if (isEditing) {
      updateMutation.mutate({ id: id as string, data: productData });
    } else {
      createMutation.mutate(productData as ProductCreateRequest);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  if (isLoadingProduct && isEditing) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando producto...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-cream-100">
      <View className="pt-4">
        <MainPagesHeader
          title={isEditing ? 'Editar Producto' : 'Nuevo Producto'}
          backRoute="/(admin)/products"
          backReplace={true}
        />
      </View>

      <ScrollView
        className="flex-1 px-6 mt-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <ImagePickerComponent
          currentImageUrl={formData.image_url}
          onImageSelected={(url) =>
            setFormData((prev) => ({ ...prev, image_url: url }))
          }
          folder="products"
          label="Imagen del producto *"
        />

        <View className="mb-4">
          <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
            Nombre *
          </Text>
          <TextInput
            value={formData.name}
            onChangeText={(text) =>
              setFormData((prev) => ({ ...prev, name: text }))
            }
            placeholder="Ej: Café Americano"
            className="bg-white rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base border-2 border-brown-200"
            placeholderTextColor="#A89584"
          />
        </View>

        <View className="mb-4">
          <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
            Descripción
          </Text>
          <TextInput
            value={formData.description}
            onChangeText={(text) =>
              setFormData((prev) => ({ ...prev, description: text }))
            }
            placeholder="Descripción del producto"
            className="bg-white rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base border-2 border-brown-200"
            placeholderTextColor="#A89584"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View className="mb-4">
          <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
            Precio *
          </Text>
          <TextInput
            value={formData.base_price}
            onChangeText={(text) =>
              setFormData((prev) => ({ ...prev, base_price: text }))
            }
            placeholder="0.00"
            keyboardType="decimal-pad"
            className="bg-white rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base border-2 border-brown-200"
            placeholderTextColor="#A89584"
          />
        </View>

        <View className="mb-6">
          <View className="flex-row items-center justify-between bg-white rounded-2xl px-4 py-3 border-2 border-brown-200">
            <Text className="text-brown-800 font-poppinsSemiBold text-base">
              Disponible
            </Text>
            <Switch
              value={formData.is_available}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, is_available: value }))
              }
              trackColor={{ false: '#D1D5DB', true: '#8B7355' }}
              thumbColor={formData.is_available ? '#5E483C' : '#F3F4F6'}
            />
          </View>
        </View>

        <View className="bg-brown-100 rounded-2xl p-4 mb-6">
          <Text className="text-brown-700 font-poppinsMedium text-xs">
            💡 Nota: Las categorías, personalizaciones e ingredientes se podrán
            configurar en una actualización futura. Por ahora, el producto se
            creará con la configuración básica.
          </Text>
        </View>

        <MainButton
          mainText={
            isPending
              ? 'Guardando...'
              : isEditing
              ? 'Actualizar Producto'
              : 'Crear Producto'
          }
          onPress={handleSubmit}
          disabled={isPending}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
