import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, ActivityIndicator, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { ProductCard } from '@/components/ProductCard';
import { Icon, IMAGES } from "@/constants/images";
import { useGetProducts } from '@/hooks/products/useGetProducts';

export default function ProductsCategoryScreen() {
  const router = useRouter();
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  const { data: productsResponse, isPending, isError } = useGetProducts({ 
    page: 1, 
    page_size: 50, 
    is_available: true 
  });

  const categoryProducts = productsResponse?.products.filter(
    (product) => {
      if (product.category_info_json?.categories) {
        return product.category_info_json.categories.some(
          (cat) => cat.category_id === categoryId
        );
      }
      return product.category_info_json?.category_id === categoryId;
    }
  ) || [];

  const categoryName = categoryProducts[0]?.category_info_json?.category_name || "Categoría";

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateY]);

  return (
    <SafeAreaView className="flex-1 bg-cream-100" edges={['top', 'left', 'right']}>
      <MainPagesHeader 
        title={categoryName}
        showBackButton={true}
      />
      {isPending ? (
        <View className="flex-row justify-center py-20">
          <ActivityIndicator size="large" color="#9C6C44" />
        </View>
      ) : isError ? (
        <View className="flex-1 justify-center items-center py-20">
          <Text className="font-poppinsMedium text-base text-red-500 text-center">
            Error al cargar productos
          </Text>
        </View>
      ) : categoryProducts.length > 0 ? (
        <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY }] }}>
          <FlatList
            data={categoryProducts}
            keyExtractor={item => item.product_id.toString()}
            numColumns={2}
              contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}
            columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 20 }}
            ListHeaderComponent={
              <Text className="font-poppinsMedium text-base text-gray-600 mb-6 mt-4 text-center">
                Explora nuestra selección de {categoryName.toLowerCase()}
              </Text>
            }
            renderItem={({ item }) => (
              <View style={{ width: '48%' }}>
                <ProductCard
                  name={item.name}
                  category={item.category_info_json?.category_name || "Sin categoría"}
                  price={item.base_price}
                  image={item.image_url ? { uri: item.image_url } : IMAGES.COFFEE_PRODUCT}
                  Icon={Icon.AddIcon}
                  onAdd={() => router.push({
                    pathname: '/(mainpages)/order/customize-selected',
                    params: { product: JSON.stringify(item) }
                  })}
                  fullWidth={true}
                />
              </View>
            )}
            ListFooterComponent={<View style={{ height: 10 }} />}
            showsVerticalScrollIndicator={false}
          />
        </Animated.View>
      ) : (
        <View className="flex-1 justify-center items-center py-20">
          <Text className="font-poppinsMedium text-base text-gray-500 text-center">
            No hay productos disponibles en esta categoría
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}
