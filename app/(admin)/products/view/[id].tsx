import React from 'react';
import {
  ScrollView,
  ActivityIndicator,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { ProductAdminService } from '@/services/productAdminService';
import { IngredientAdminService } from '@/services/ingredientAdminService';
import { IMAGES } from '@/constants/images';
import { Ionicons } from '@expo/vector-icons';

export default function ProductViewScreen() {
  const params = useLocalSearchParams();
  const productId = params.id as string;

  const { data: product, isPending, isError } = useQuery({
    queryKey: ['product-admin', productId],
    queryFn: () => ProductAdminService.getProduct(productId),
    enabled: !!productId,
  });

  const { data: ingredientsData } = useQuery({
    queryKey: ['admin-ingredients-all'],
    queryFn: () => IngredientAdminService.getAllIngredients(1, 100),
  });

  const handleEdit = () => {
    router.push(`/(admin)/products/edit/${productId}` as any);
  };

  if (isPending) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Ver Producto"
            backRoute="/(admin)/products"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando producto...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Ver Producto"
            backRoute="/(admin)/products"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-brown-800 font-poppinsBold text-lg text-center">
            Producto no encontrado
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-cream-100">
      <View className="pt-4">
        <MainPagesHeader
          title="Ver Producto"
          backRoute="/(admin)/products"
          backReplace={true}
        />
      </View>

      <ScrollView
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Imagen del producto */}
        <View className="bg-white rounded-3xl p-6 shadow-sm mb-4">
          <Image
            source={product.image_url ? { uri: product.image_url } : IMAGES.NO_IMAGE}
            className="w-full h-64 rounded-2xl"
            resizeMode="cover"
          />
        </View>

        {/* Información básica */}
        <View className="bg-white rounded-3xl p-6 shadow-sm mb-4">
          <View className="flex-row justify-between items-start mb-4 flex-wrap">
            <View className="flex-1 mr-3">
              <Text 
                className="text-brown-800 font-poppinsBold mb-2"
                style={{ fontSize: 22, flexWrap: 'wrap' }}
              >
                {product.name}
              </Text>
              <Text className="text-brown-800 font-poppinsBold text-2xl">
                ${Number(product.base_price).toFixed(2)}
              </Text>
            </View>
            <View
              className={`px-3 py-2 rounded-full ${
                product.is_available ? 'bg-green-100' : 'bg-red-100'
              }`}
            >
              <Text
                className={`font-poppinsMedium ${
                  product.is_available ? 'text-green-600' : 'text-red-600'
                }`}
                style={{ fontSize: 13 }}
              >
                {product.is_available ? 'Disponible' : 'No disponible'}
              </Text>
            </View>
          </View>

          {product.description && (
            <>
              <Text className="text-brown-600 font-poppinsSemiBold text-sm mb-2">
                Descripción
              </Text>
              <Text 
                className="text-brown-700 font-poppinsRegular mb-4"
                style={{ fontSize: 14, flexWrap: 'wrap' }}
              >
                {product.description}
              </Text>
            </>
          )}
        </View>

        {/* Categorías */}
        {product.category_info_json && (
          <View className="bg-white rounded-3xl p-6 shadow-sm mb-4">
            <Text className="text-brown-800 font-poppinsBold text-lg mb-3">
              📁 Categoría
            </Text>
            <View className="bg-cream-50 rounded-2xl px-4 py-3">
              <Text 
                className="text-brown-800 font-poppinsMedium"
                style={{ fontSize: 14, flexWrap: 'wrap' }}
              >
                {product.category_info_json.category_name}
              </Text>
            </View>
          </View>
        )}

        {/* Personalización */}
        {product.customization_details_json && 
         Object.keys(product.customization_details_json).length > 0 && (
          <View className="bg-white rounded-3xl p-6 shadow-sm mb-4">
            <Text className="text-brown-800 font-poppinsBold text-lg mb-3">
              ⚙️ Personalización
            </Text>
            <View className="space-y-3">
              {Object.values(product.customization_details_json).map((group: any, index: number) => (
                <View key={index} className="bg-cream-50 rounded-2xl p-4">
                  <Text 
                    className="text-brown-800 font-poppinsBold mb-2"
                    style={{ fontSize: 15, flexWrap: 'wrap' }}
                  >
                    {group.display_name}
                  </Text>
                  <Text 
                    className="text-brown-500 font-poppinsRegular text-xs mb-3"
                    style={{ flexWrap: 'wrap' }}
                  >
                    Sistema: {group.system_name}
                  </Text>
                  {group.options && group.options.length > 0 && (
                    <View className="space-y-2">
                      {group.options.map((option: any, optIdx: number) => (
                        <View
                          key={optIdx}
                          className="bg-white rounded-xl px-3 py-2 flex-row justify-between items-center"
                        >
                          <View className="flex-1 mr-2 flex-shrink">
                            <Text 
                              className="text-brown-800 font-poppinsMedium"
                              style={{ fontSize: 13, flexWrap: 'wrap' }}
                              numberOfLines={2}
                            >
                              {option.name}
                            </Text>
                            {option.details && (
                              <Text 
                                className="text-brown-500 font-poppinsRegular"
                                style={{ fontSize: 11, flexWrap: 'wrap' }}
                                numberOfLines={2}
                              >
                                {option.details}
                              </Text>
                            )}
                          </View>
                          <Text className="text-brown-600 font-poppinsSemiBold text-sm">
                            +${option.extra_cost?.toFixed(2) || '0.00'}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Ingredientes */}
        {product.ingredients_json?.ingredients && 
         product.ingredients_json.ingredients.length > 0 && (
          <View className="bg-white rounded-3xl p-6 shadow-sm mb-4">
            <Text className="text-brown-800 font-poppinsBold text-lg mb-3">
              🥤 Ingredientes
            </Text>
            <View className="space-y-2">
              {product.ingredients_json.ingredients.map((ing: any, index: number) => {
                const ingredientName = ingredientsData?.ingredients.find(
                  (i: any) => i.ingredient_id === ing.ingredientId
                )?.name || ing.ingredientName || `Ingrediente ${index + 1}`;
                
                return (
                  <View
                    key={index}
                    className="bg-cream-50 rounded-2xl px-4 py-3 flex-row justify-between items-center"
                  >
                    <Text 
                      className="text-brown-800 font-poppinsMedium flex-1 mr-2"
                      style={{ fontSize: 14, flexWrap: 'wrap' }}
                      numberOfLines={2}
                    >
                      {ingredientName}
                    </Text>
                    <Text className="text-brown-600 font-poppinsSemiBold text-sm">
                      {ing.quantity} {ing.unit}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Botón de editar */}
        <TouchableOpacity
          onPress={handleEdit}
          className="bg-brown-600 rounded-2xl py-4 flex-row items-center justify-center mb-4"
          activeOpacity={0.7}
        >
          <Ionicons name="create-outline" size={24} color="#FFFFFF" />
          <Text className="text-white font-poppinsBold text-base ml-2">
            Editar Producto
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
