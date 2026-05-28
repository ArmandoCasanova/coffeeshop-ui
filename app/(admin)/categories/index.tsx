import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { CategoryAdminService } from '@/services/categoryAdminService';
import { CategoryResponse } from '@/models/Admin';
import { Icon, IMAGES } from '@/constants/images';
import { useSnackbar } from '@/hooks/useSnackbar';

export default function CategoriesListScreen() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const { data, isPending, error } = useQuery({
    queryKey: ['admin-categories', page, searchQuery],
    queryFn: () =>
      searchQuery
        ? CategoryAdminService.searchCategories(searchQuery, page, 20)
        : CategoryAdminService.getAllCategories(page, 20),
  });

  // Resetear a página 1 cuando cambia la búsqueda
  React.useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  const deleteMutation = useMutation({
    mutationFn: (categoryId: string) =>
      CategoryAdminService.deleteCategory(categoryId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
      showSnackbar({
        message: 'Categoría eliminada correctamente',
        type: 'success',
      });
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al eliminar la categoría',
        type: 'error',
      });
    },
  });

  const handleDelete = (category: CategoryResponse) => {
    Alert.alert(
      'Eliminar Categoría',
      `¿Estás seguro de eliminar "${category.name}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => deleteMutation.mutate(category.category_id),
        },
      ]
    );
  };

  const handleEdit = (categoryId: string) => {
    router.push(`/(admin)/categories/edit/${categoryId}` as any);
  };

  const handleCreate = () => {
    router.push('/(admin)/categories/create' as any);
  };

  const renderCategory = (category: CategoryResponse) => (
    <View
      key={category.category_id}
      className="bg-white rounded-2xl p-4 mb-3 shadow-sm"
    >
      <View className="flex-row">
        <Image
          source={category.image_url ? { uri: category.image_url } : IMAGES.CATEGORY_IMAGE}
          className="w-20 h-20 rounded-xl"
          resizeMode="cover"
        />

        <View className="flex-1 ml-4">
          <Text 
            className="text-brown-800 font-poppinsBold mb-1"
            style={{ fontSize: 15, flexWrap: 'wrap' }}
            numberOfLines={2}
          >
            {category.name}
          </Text>

          {category.description && (
            <Text
              className="text-brown-600 font-poppinsRegular mb-3"
              style={{ fontSize: 13, flexWrap: 'wrap' }}
              numberOfLines={2}
            >
              {category.description}
            </Text>
          )}

          <View className="flex-row gap-2 flex-wrap">
            <TouchableOpacity
              onPress={() => handleEdit(category.category_id)}
              className="flex-1 bg-brown-600 rounded-xl py-2 items-center min-w-[100px]"
              activeOpacity={0.7}
            >
              <Text className="text-white font-poppinsSemiBold text-sm">
                Editar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleDelete(category)}
              className="flex-1 bg-red-500 rounded-xl py-2 items-center min-w-[100px]"
              activeOpacity={0.7}
              disabled={deleteMutation.isPending}
            >
              <Text className="text-white font-poppinsSemiBold text-sm">
                {deleteMutation.isPending ? 'Eliminando...' : 'Eliminar'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-cream-100">
      <View className="pt-4">
        <MainPagesHeader
          title="Categorías"
          backRoute="/(admin)"
          backReplace={true}
        />
      </View>

      <View className="px-6 mt-4">
        <View className="bg-white rounded-2xl px-4 py-3 mb-4 flex-row items-center">
          <Icon.AddIcon width={20} height={20} fill="#8B7355" />
          <TextInput
            placeholder="Buscar categorías..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 ml-3 text-brown-800 font-poppinsMedium text-base"
            placeholderTextColor="#A89584"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Icon.Cancel width={20} height={20} fill="#A89584" />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          onPress={handleCreate}
          className="bg-brown-600 rounded-2xl py-4 mb-4 flex-row items-center justify-center"
          activeOpacity={0.7}
        >
          <Icon.AddIcon width={24} height={24} fill="#FFFFFF" />
          <Text className="text-white font-poppinsBold text-base ml-2">
            Crear Nueva Categoría
          </Text>
        </TouchableOpacity>
      </View>

      {isPending ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando categorías...
          </Text>
        </View>
      ) : error ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-brown-800 font-poppinsBold text-lg text-center mb-2">
            Error al cargar categorías
          </Text>
          <Text className="text-brown-600 font-poppinsMedium text-sm text-center">
            {(error as any).message || 'Intenta de nuevo más tarde'}
          </Text>
        </View>
      ) : (
        <ScrollView
          className="flex-1 px-6"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {data && data.categories.length > 0 ? (
            <>
              <Text className="text-brown-800 font-poppinsBold text-base mb-3">
                {data.total} categoría{data.total !== 1 ? 's' : ''} encontrada
                {data.total !== 1 ? 's' : ''}
              </Text>
              {data.categories.map(renderCategory)}

              {/* Paginación */}
              {data.total > 20 && (
                <View className="flex-row justify-between items-center mt-4 gap-2">
                  <TouchableOpacity
                    onPress={() => setPage(page - 1)}
                    disabled={page === 1}
                    className={`flex-1 rounded-2xl py-3 ${
                      page === 1 ? 'bg-gray-300' : 'bg-brown-600'
                    }`}
                    activeOpacity={0.7}
                  >
                    <Text
                      className={`font-poppinsSemiBold text-center ${
                        page === 1 ? 'text-gray-500' : 'text-white'
                      }`}
                    >
                      ← Anterior
                    </Text>
                  </TouchableOpacity>

                  <View className="bg-brown-100 rounded-2xl px-4 py-3">
                    <Text className="text-brown-800 font-poppinsBold text-center">
                      Página {page} de {Math.ceil(data.total / 20)}
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => setPage(page + 1)}
                    disabled={page >= Math.ceil(data.total / 20)}
                    className={`flex-1 rounded-2xl py-3 ${
                      page >= Math.ceil(data.total / 20) ? 'bg-gray-300' : 'bg-brown-600'
                    }`}
                    activeOpacity={0.7}
                  >
                    <Text
                      className={`font-poppinsSemiBold text-center ${
                        page >= Math.ceil(data.total / 20) ? 'text-gray-500' : 'text-white'
                      }`}
                    >
                      Siguiente →
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          ) : (
            <View className="items-center justify-center py-20">
              <Icon.AddIcon width={80} height={80} fill="#D0B493" />
              <Text className="text-brown-800 font-poppinsBold text-lg mt-4">
                No hay categorías
              </Text>
              <Text className="text-brown-600 font-poppinsMedium text-sm mt-2 text-center">
                {searchQuery
                  ? 'No se encontraron categorías con ese nombre'
                  : 'Crea la primera categoría para empezar'}
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

