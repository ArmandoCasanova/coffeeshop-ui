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
import { ProductAdminService } from '@/services/productAdminService';
import { TProduct } from '@/models/Product';
import { Icon, IMAGES } from '@/constants/images';
import { useSnackbar } from '@/hooks/useSnackbar';

export default function ProductsListScreen() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const { data, isPending, error } = useQuery({
    queryKey: ['admin-products', page, searchQuery],
    queryFn: () =>
      searchQuery
        ? ProductAdminService.searchProducts(searchQuery, page, 20)
        : ProductAdminService.getAllProducts(page, 20),
  });

  // Resetear a página 1 cuando cambia la búsqueda
  React.useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  const deleteMutation = useMutation({
    mutationFn: (productId: string) =>
      ProductAdminService.deleteProduct(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      showSnackbar({
        message: 'Producto eliminado correctamente',
        type: 'success',
      });
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al eliminar el producto',
        type: 'error',
      });
    },
  });

  const handleDelete = (product: TProduct) => {
    Alert.alert(
      'Eliminar Producto',
      `¿Estás seguro de eliminar "${product.name}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => deleteMutation.mutate(product.product_id),
        },
      ]
    );
  };

  const handleEdit = (productId: string) => {
    router.push(`/(admin)/products/edit/${productId}` as any);
  };

  const handleView = (productId: string) => {
    router.push(`/(admin)/products/view/${productId}` as any);
  };

  const handleCreate = () => {
    router.push('/(admin)/products/create' as any);
  };

  const renderProduct = (product: TProduct) => (
    <View
      key={product.product_id}
      className="bg-white rounded-2xl p-4 mb-3 shadow-sm"
    >
      <View className="flex-row">
        <Image
          source={product.image_url ? { uri: product.image_url } : IMAGES.NO_IMAGE}
          className="w-20 h-20 rounded-xl"
          resizeMode="cover"
        />

        <View className="flex-1 ml-4">
          <View className="flex-row items-start justify-between mb-1 flex-wrap">
            <Text 
              className="text-brown-800 font-poppinsBold flex-1 mr-2"
              style={{ fontSize: 15, flexWrap: 'wrap' }}
              numberOfLines={2}
            >
              {product.name}
            </Text>
            <View
              className={`px-2 py-1 rounded-full ${
                product.is_available ? 'bg-green-100' : 'bg-red-100'
              }`}
            >
              <Text
                className={`text-xs font-poppinsMedium ${
                  product.is_available ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {product.is_available ? 'Disponible' : 'No disponible'}
              </Text>
            </View>
          </View>

          {product.description && (
            <Text
              className="text-brown-600 font-poppinsRegular mb-2"
              style={{ fontSize: 13, flexWrap: 'wrap' }}
              numberOfLines={2}
            >
              {product.description}
            </Text>
          )}

          <Text className="text-brown-800 font-poppinsBold text-lg mb-2">
            ${Number(product.base_price).toFixed(2)}
          </Text>

          <View className="flex-row gap-2 flex-wrap">
            <TouchableOpacity
              testID={`btn-ver-${product.product_id}`}
              onPress={() => handleView(product.product_id)}
              className="flex-1 bg-brown-200 rounded-xl py-2 items-center min-w-[70px]"
              activeOpacity={0.7}
            >
              <Text className="text-white font-poppinsSemiBold text-sm">
                Ver
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              testID={`btn-editar-${product.product_id}`}
              onPress={() => handleEdit(product.product_id)}
              className="flex-1 bg-brown-600 rounded-xl py-2 items-center min-w-[70px]"
              activeOpacity={0.7}
            >
              <Text className="text-white font-poppinsSemiBold text-sm">
                Editar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              testID={`btn-eliminar-${product.product_id}`}
              onPress={() => handleDelete(product)}
              className="flex-1 bg-red-500 rounded-xl py-2 items-center min-w-[70px]"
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
          title="Productos"
          backRoute="/(admin)"
          backReplace={true}
        />
      </View>

      <View className="px-6 mt-4">
        <View className="bg-white rounded-2xl px-4 py-3 mb-4 flex-row items-center">
          <Icon.AddIcon width={20} height={20} fill="#8B7355" />
          <TextInput
            placeholder="Buscar productos..."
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
          testID="btn-crear-nuevo-producto"
          onPress={handleCreate}
          className="bg-brown-600 rounded-2xl py-4 mb-4 flex-row items-center justify-center"
          activeOpacity={0.7}
        >
          <Icon.AddIcon width={24} height={24} fill="#FFFFFF" />
          <Text className="text-white font-poppinsBold text-base ml-2">
            Crear Nuevo Producto
          </Text>
        </TouchableOpacity>
      </View>

      {isPending ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando productos...
          </Text>
        </View>
      ) : error ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-brown-800 font-poppinsBold text-lg text-center mb-2">
            Error al cargar productos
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
          {data && data.products.length > 0 ? (
            <>
              <Text className="text-brown-800 font-poppinsBold text-base mb-3">
                {data.total} producto{data.total !== 1 ? 's' : ''} encontrado
                {data.total !== 1 ? 's' : ''}
              </Text>
              {data.products.map(renderProduct)}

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
              <Icon.Coffee width={80} height={80} fill="#D0B493" />
              <Text className="text-brown-800 font-poppinsBold text-lg mt-4">
                No hay productos
              </Text>
              <Text className="text-brown-600 font-poppinsMedium text-sm mt-2 text-center">
                {searchQuery
                  ? 'No se encontraron productos con ese nombre'
                  : 'Crea el primer producto para empezar'}
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

