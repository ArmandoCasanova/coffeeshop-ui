import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { IngredientAdminService } from '@/services/ingredientAdminService';
import { IngredientResponse } from '@/models/Admin';
import { Icon } from '@/constants/images';
import { useSnackbar } from '@/hooks/useSnackbar';

export default function IngredientsListScreen() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const { data, isPending, error } = useQuery({
    queryKey: ['admin-ingredients', page, searchQuery],
    queryFn: () =>
      searchQuery
        ? IngredientAdminService.searchIngredients(searchQuery, page, 20)
        : IngredientAdminService.getAllIngredients(page, 20),
  });

  // Resetear a página 1 cuando cambia la búsqueda
  React.useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  const deleteMutation = useMutation({
    mutationFn: (ingredientId: string) =>
      IngredientAdminService.deleteIngredient(ingredientId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-ingredients'] });
      showSnackbar({
        message: 'Ingrediente eliminado correctamente',
        type: 'success',
      });
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al eliminar el ingrediente',
        type: 'error',
      });
    },
  });

  const handleDelete = (ingredient: IngredientResponse) => {
    Alert.alert(
      'Eliminar Ingrediente',
      `¿Estás seguro de eliminar "${ingredient.name}"? Esta acción podría afectar productos que usan este ingrediente.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => deleteMutation.mutate(ingredient.ingredient_id),
        },
      ]
    );
  };

  const handleEdit = (ingredientId: string) => {
    router.push(`/(admin)/ingredients/edit/${ingredientId}` as any);
  };

  const handleCreate = () => {
    router.push('/(admin)/ingredients/create' as any);
  };

  const getStockStatus = (current: number, optimal: number) => {
    const percentage = (current / optimal) * 100;
    if (percentage >= 80) return { color: 'bg-green-100', textColor: 'text-green-600', label: 'OK' };
    if (percentage >= 50) return { color: 'bg-yellow-100', textColor: 'text-yellow-600', label: 'Medio' };
    if (percentage >= 20) return { color: 'bg-orange-100', textColor: 'text-orange-600', label: 'Bajo' };
    return { color: 'bg-red-100', textColor: 'text-red-600', label: 'Crítico' };
  };

  const renderIngredient = (ingredient: IngredientResponse) => {
    const stockStatus = getStockStatus(ingredient.stock_current_level, ingredient.stock_optimal_level);
    const stockPercentage = Math.min(100, (ingredient.stock_current_level / ingredient.stock_optimal_level) * 100);

    return (
      <View
        key={ingredient.ingredient_id}
        className="bg-white rounded-2xl p-4 mb-3 shadow-sm"
      >
        <View className="flex-row items-start justify-between mb-3 flex-wrap">
          <View className="flex-1 mr-2 flex-shrink">
            <Text 
              className="text-brown-800 font-poppinsBold mb-1"
              style={{ fontSize: 15, flexWrap: 'wrap' }}
              numberOfLines={2}
            >
              {ingredient.name}
            </Text>
            <Text 
              className="text-brown-600 font-poppinsMedium"
              style={{ fontSize: 13, flexWrap: 'wrap' }}
              numberOfLines={1}
            >
              Unidad: {ingredient.unit_of_measure}
            </Text>
          </View>
          <View className={`px-3 py-1 rounded-full ${stockStatus.color}`}>
            <Text className={`text-xs font-poppinsSemiBold ${stockStatus.textColor}`}>
              {stockStatus.label}
            </Text>
          </View>
        </View>

        <View className="mb-3">
          <View className="flex-row justify-between mb-2">
            <Text className="text-brown-600 font-poppinsMedium text-sm">
              Stock: {ingredient.stock_current_level} / {ingredient.stock_optimal_level}
            </Text>
            <Text className="text-brown-600 font-poppinsMedium text-sm">
              {stockPercentage.toFixed(0)}%
            </Text>
          </View>
          <View className="bg-gray-200 rounded-full h-2 overflow-hidden">
            <View
              className={stockStatus.color.replace('100', '500')}
              style={{ width: `${stockPercentage}%`, height: '100%' }}
            />
          </View>
        </View>

        <View className="flex-row gap-2 flex-wrap">
          <TouchableOpacity
            onPress={() => handleEdit(ingredient.ingredient_id)}
            className="flex-1 bg-brown-600 rounded-xl py-2 items-center min-w-[100px]"
            activeOpacity={0.7}
          >
            <Text className="text-white font-poppinsSemiBold text-sm">
              Editar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleDelete(ingredient)}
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
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-cream-100">
      <View className="pt-4">
        <MainPagesHeader
          title="Ingredientes"
          backRoute="/(admin)"
          backReplace={true}
        />
      </View>

      <View className="px-6 mt-4">
        <View className="bg-white rounded-2xl px-4 py-3 mb-4 flex-row items-center">
          <Icon.AddIcon width={20} height={20} fill="#8B7355" />
          <TextInput
            placeholder="Buscar ingredientes..."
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
            Crear Nuevo Ingrediente
          </Text>
        </TouchableOpacity>
      </View>

      {isPending ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando ingredientes...
          </Text>
        </View>
      ) : error ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-brown-800 font-poppinsBold text-lg text-center mb-2">
            Error al cargar ingredientes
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
          {data && data.ingredients.length > 0 ? (
            <>
              <Text className="text-brown-800 font-poppinsBold text-base mb-3">
                {data.total} ingrediente{data.total !== 1 ? 's' : ''} encontrado
                {data.total !== 1 ? 's' : ''}
              </Text>
              {data.ingredients.map(renderIngredient)}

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
              <Icon.Star width={80} height={80} fill="#D0B493" />
              <Text className="text-brown-800 font-poppinsBold text-lg mt-4">
                No hay ingredientes
              </Text>
              <Text className="text-brown-600 font-poppinsMedium text-sm mt-2 text-center">
                {searchQuery
                  ? 'No se encontraron ingredientes con ese nombre'
                  : 'Crea el primer ingrediente para empezar'}
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

