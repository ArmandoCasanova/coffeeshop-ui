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

export default function HomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const [userId, setUserId] = useState<string>("");
  const [userName, setUserName] = useState<string>("Usuario");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  // Obtener datos del usuario del storage
  useEffect(() => {
    const getUserData = async () => {
      const storedUserId = await AsyncStorage.getItem("userId");
      const storedUserName = await AsyncStorage.getItem("userName");
      
      if (storedUserId) {
        setUserId(storedUserId);
      }
      if (storedUserName) {
        setUserName(storedUserName);
      }
    };
    getUserData();
  }, []);

  // Obtener productos populares, favoritos y categorías del backend
  const { data: popularProducts, isLoading: isLoadingPopular } = useGetPopularProducts(10);
  const { data: favoriteProducts, isLoading: isLoadingFavorites } = useGetFavoriteProducts(userId, 10);
  const { data: popularCategories, isLoading: isLoadingCategories } = useGetPopularCategories(10);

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
          <Text className="font-poppinsMedium text-2xl">Hola, {userName}👋</Text>
          <Text className="font-poppinsMedium text-m">Ordena y disfruta ahora mismo!</Text>
        </View>

        <View className="p-2 rounded-full">
          <TouchableOpacity
            className="rounded-xl p-2" // fondo, redondeado y padding
            onPress={() => router.push('/(mainpages)/home')}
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
        {isLoadingCategories ? (
          <View className="flex-row justify-center py-4">
            <ActivityIndicator size="small" color="#9C6C44" />
          </View>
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
                onPress={() => router.push('/(mainpages)/home')}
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
        {isLoadingPopular ? (
          <View className="flex-row justify-center py-8">
            <ActivityIndicator size="large" color="#9C6C44" />
          </View>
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
                onAdd={() => router.push('/(mainpages)/home')}
              />
            ))}
          </ScrollView>
        ) : (
          <Text className="font-poppinsRegular text-sm text-gray-500 text-center py-4">
            No hay productos populares disponibles
          </Text>
        )}
      </View>

      <View className="mt-6 mb-20">
        <Text className="font-poppinsBlack text-lg mb-3">Favoritos</Text>
        {isLoadingFavorites ? (
          <View className="flex-row justify-center py-8">
            <ActivityIndicator size="large" color="#9C6C44" />
          </View>
        ) : favoriteProducts && favoriteProducts.length > 0 ? (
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
                onAdd={() => router.push('/(mainpages)/home')}
              />
            ))}
          </ScrollView>
        ) : (
          <Text className="font-poppinsRegular text-sm text-gray-500 text-center py-4">
            No hay productos favoritos disponibles
          </Text>
        )}
      </View>
    </Animated.ScrollView>
  );
}
