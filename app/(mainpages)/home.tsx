import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Image, ScrollView, Animated, useWindowDimensions, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Icon, IMAGES } from "@/constants/images";
import { ProductCard } from '@/components/ProductCard';
import { CategoryButton } from '@/components/CategoryButton';
import { useGetPopularProducts } from '@/hooks/products/useGetPopularProducts';
import { useGetFavoriteProducts } from '@/hooks/products/useGetFavoriteProducts';
import { useGetPopularCategories } from '@/hooks/products/useGetPopularCategories';
import { useGetProducts } from '@/hooks/products/useGetProducts';

export default function HomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const [userId, setUserId] = useState<string>("");
  const [userName, setUserName] = useState<string>("Usuario");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    const getUserData = async () => {
      const storedUserId = await AsyncStorage.getItem("userId");
      const storedUserName = await AsyncStorage.getItem("userName");
      
      if (storedUserId) {
        setUserId(storedUserId);
      }
      if (storedUserName) {
        const firstName = storedUserName.split(' ')[0];
        setUserName(firstName);
      }
    };
    getUserData();
  }, []);

  const { data: popularProducts, isPending: isPendingPopular, isError: isErrorPopular } = useGetPopularProducts(10);
  const { data: favoriteProducts, isPending: isPendingFavorites, isError: isErrorFavorites } = useGetFavoriteProducts(userId, 10);
  const { data: popularCategories, isPending: isPendingCategories, isError: isErrorCategories } = useGetPopularCategories(10);
  const { data: allProductsResponse, isPending: isPendingProducts, isError: isErrorProducts } = useGetProducts({ page: 1, page_size: 50, is_available: true });
  
  const getProductsByCategory = (categoryId: string) => {
    if (!allProductsResponse?.products) return [];
    return allProductsResponse.products
      .filter((product) => {
        if (product.category_info_json?.categories) {
          return product.category_info_json.categories.some(
            (cat: any) => cat.category_id === categoryId
          );
        }
        return product.category_info_json?.category_id === categoryId;
      })
      .slice(0, 5); 
  };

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
    <Animated.ScrollView
      className="flex-1 bg-cream-100 p-6 mb-20"
      showsVerticalScrollIndicator={false}
      style={{
        opacity: fadeAnim,
        transform: [{ translateY }]
      }}
    >
      <View className="flex-row mt-10 items-center justify-between">
        <View>
          <Text className="font-poppinsMedium text-2xl">Hola, {userName}</Text>
          <Text className="font-poppinsMedium text-m">Ordena y disfruta ahora mismo!</Text>
        </View>

        <View className="p-2 rounded-full">
          <TouchableOpacity
            className="rounded-xl p-2"
            onPress={() => router.push('/(mainpages)/notifications')}
          >
            <Icon.NotificatioIcon width={30} height={30} fill="#9C6C44" />
          </TouchableOpacity>
        </View>
      </View>

      <Image
        className="rounded-2xl mt-5"
        source={IMAGES.COFFEE_DAY}
        style={{
          width: width * 0.9,
          height: height * 0.2,
          resizeMode: "cover",
          alignSelf: "center",
        }}
      />

      <View className="mt-6">
        {isPendingCategories ? (
          <View className="flex-row justify-center py-4">
            <ActivityIndicator size="small" color="#9C6C44" />
          </View>
        ) : isErrorCategories ? (
          <Text className="font-poppinsRegular text-sm text-red-500 text-center py-4">
            Error al cargar categorías
          </Text>
        ) : popularCategories && popularCategories.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 5 }}
          >
            {popularCategories.map((category) => (
              <CategoryButton
                key={category.category_id}
                label={category.name}
                image={category.image_url ? { uri: category.image_url } : IMAGES.CATEGORY_IMAGE}
                onPress={() => router.push({
                  pathname: '/(mainpages)/products-category',
                  params: { categoryId: category.category_id }
                })}
              />
            ))}
          </ScrollView>
        ) : (
          <Text className="font-poppinsRegular text-sm text-gray-500 text-center py-4">
            No hay categorías disponibles
          </Text>
        )}
      </View>

      <View className="mt-6">
        <Text className="font-poppinsBlack text-lg mb-3">Populares</Text>
        {isPendingPopular ? (
          <View className="flex-row justify-center py-8">
            <ActivityIndicator size="large" color="#9C6C44" />
          </View>
        ) : isErrorPopular ? (
          <Text className="font-poppinsRegular text-sm text-red-500 text-center py-4">
            Error al cargar productos populares
          </Text>
        ) : popularProducts && popularProducts.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16 }}
          >
            {popularProducts.map((product) => (
              <ProductCard
                key={product.product_id}
                name={product.name}
                category={product.category_info_json?.category_name || "Sin categoría"}
                price={product.base_price}
                image={product.image_url ? { uri: product.image_url } : IMAGES.COFFEE_PRODUCT}
                Icon={Icon.AddIcon}
                onAdd={() => router.push({
                  pathname: '/(mainpages)/order/customize-selected',
                  params: { product: JSON.stringify(product) }
                })}
              />
            ))}
          </ScrollView>
        ) : (
          <Text className="font-poppinsRegular text-sm text-gray-500 text-center py-4">
            No hay productos populares disponibles
          </Text>
        )}
      </View>

      {!isPendingFavorites && !isErrorFavorites && favoriteProducts && favoriteProducts.length > 0 && (
        <View className="mt-6">
          <Text className="font-poppinsBlack text-lg mb-3">Favoritos</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16 }}
          >
            {favoriteProducts.map((product) => (
              <ProductCard
                key={product.product_id}
                name={product.name}
                category={product.category_info_json?.category_name || "Sin categoría"}
                price={product.base_price}
                image={product.image_url ? { uri: product.image_url } : IMAGES.COFFEE_PRODUCT}
                Icon={Icon.AddIcon}
                onAdd={() => router.push({
                  pathname: '/(mainpages)/order/customize-selected',
                  params: { product: JSON.stringify(product) }
                })}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {!isPendingCategories && !isErrorCategories && !isPendingProducts && !isErrorProducts && popularCategories && popularCategories.length > 0 && popularCategories.map((category) => {
        const categoryProducts = getProductsByCategory(category.category_id);
        
        if (categoryProducts.length === 0) return null;
        
        return (
          <View key={category.category_id} className="mt-6">
            <View className="flex-row justify-between items-center mb-3">
              <Text className="font-poppinsBlack text-lg">{category.name}</Text>
              <TouchableOpacity 
                onPress={() => router.push({
                  pathname: '/(mainpages)/products-category',
                  params: { categoryId: category.category_id }
                })}
              >
                <Text className="font-poppinsMedium text-sm text-brown-600">Ver todos</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 16 }}
            >
              {categoryProducts.map((product) => (
                <ProductCard
                  key={product.product_id}
                  name={product.name}
                  category={product.category_info_json?.category_name || "Sin categoría"}
                  price={product.base_price}
                  image={product.image_url ? { uri: product.image_url } : IMAGES.COFFEE_PRODUCT}
                  Icon={Icon.AddIcon}
                  onAdd={() => router.push({
                    pathname: '/(mainpages)/order/customize-selected',
                    params: { product: JSON.stringify(product) }
                  })}
                />
              ))}
            </ScrollView>
          </View>
        );
      })}

      <View className="mb-20" />
    </Animated.ScrollView>
  );
}
