import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { MainButton } from '@/components/MainButton';
import { ImagePickerComponent } from '@/components/ImagePicker';
import { CategoryAdminService } from '@/services/categoryAdminService';
import { CategoryCreateRequest } from '@/models/Admin';
import { useSnackbar } from '@/hooks/useSnackbar';

export default function CategoryFormScreen() {
  const params = useLocalSearchParams();
  const categoryId = params.id as string | undefined;
  const isEditMode = !!categoryId;
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const { data: category, isPending: isPendingCategory, isError: isErrorCategory } = useQuery({
    queryKey: ['category', categoryId],
    queryFn: () => CategoryAdminService.getCategory(categoryId!),
    enabled: isEditMode,
  });

  useEffect(() => {
    if (category) {
      setName(category.name);
      setDescription(category.description || '');
      setImageUrl(category.image_url || '');
    }
  }, [category]);

  const createMutation = useMutation({
    mutationFn: (data: CategoryCreateRequest) =>
      CategoryAdminService.createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
      showSnackbar({
        message: 'Categoría creada correctamente',
        type: 'success',
      });
      router.back();
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al crear la categoría',
        type: 'error',
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: CategoryCreateRequest) =>
      CategoryAdminService.updateCategory(categoryId!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
      queryClient.invalidateQueries({ queryKey: ['category', categoryId] });
      showSnackbar({
        message: 'Categoría actualizada correctamente',
        type: 'success',
      });
      router.back();
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al actualizar la categoría',
        type: 'error',
      });
    },
  });

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Error', 'La descripción es obligatoria');
      return;
    }

    const categoryData: CategoryCreateRequest = {
      name: name.trim(),
      description: description.trim(),
      image_url: imageUrl || undefined,
    };

    if (isEditMode) {
      updateMutation.mutate(categoryData);
    } else {
      createMutation.mutate(categoryData);
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  if (isEditMode && isPendingCategory) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Editar Categoría"
            backRoute="/(admin)/categories"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando categoría...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isEditMode && isErrorCategory) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Editar Categoría"
            backRoute="/(admin)/categories"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-brown-600 font-poppinsMedium text-base">
            Error al cargar categoría
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-cream-100">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className="pt-4">
          <MainPagesHeader
            title={isEditMode ? 'Editar Categoría' : 'Nueva Categoría'}
            backRoute="/(admin)/categories"
            backReplace={true}
          />
        </View>

        <ScrollView
          className="flex-1 px-6 mt-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          <View className="bg-white rounded-3xl p-6 shadow-sm mb-6">
            <Text className="text-brown-800 font-poppinsBold text-xl mb-6">
              Información de la Categoría
            </Text>

            <ImagePickerComponent
              currentImageUrl={imageUrl}
              onImageSelected={setImageUrl}
              folder="categories"
              label="Imagen de la Categoría"
            />

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Nombre *
              </Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Ej: Bebidas Calientes"
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
              />
            </View>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Descripción *
              </Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Describe la categoría..."
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                style={{ minHeight: 100 }}
              />
            </View>

            <View className="bg-brown-50 rounded-2xl p-4 mt-2">
              <Text className="text-brown-600 font-poppinsMedium text-xs">
                💡 Los campos marcados con * son obligatorios
              </Text>
            </View>
          </View>

          <MainButton
            mainText={
              isSubmitting
                ? isEditMode
                  ? 'Actualizando...'
                  : 'Creando...'
                : isEditMode
                ? 'Actualizar Categoría'
                : 'Crear Categoría'
            }
            onPress={handleSubmit}
            disabled={isSubmitting}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

