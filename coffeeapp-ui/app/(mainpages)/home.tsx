import React, { useEffect, useRef } from 'react';
import { View, Text, Image, ScrollView, Animated, useWindowDimensions, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Icon, IMAGES } from "@/constants/images";
import { ProductCard } from '@/components/ProductCard';
import { CategoryButton } from '@/components/CategoryButton';

export default function HomeScreen() {
  const router = useRouter();
  const userName = "Daniel";
  const { width, height } = useWindowDimensions();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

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
  }, []);

  const products = [
    { id: 1, name: "Caramel", category: "Frappé", price: 10, image: IMAGES.COFFEE_PRODUCT },
    { id: 2, name: "Mocha", category: "Latte", price: 12, image: IMAGES.COFFEE_PRODUCT },
    { id: 3, name: "Espresso", category: "Shot", price: 8, image: IMAGES.COFFEE_PRODUCT },
    { id: 4, name: "Vanilla", category: "Frappé", price: 11, image: IMAGES.COFFEE_PRODUCT },
    { id: 5, name: "Chocolate", category: "Smoothie", price: 14, image: IMAGES.COFFEE_PRODUCT },
  ];

  const categories = [
    { id: 1, name: "Frappé", icon: IMAGES.CATEGORY_IMAGE },
    { id: 2, name: "Latte", icon: IMAGES.CATEGORY_IMAGE },
    { id: 3, name: "Espresso", icon: IMAGES.CATEGORY_IMAGE },
    { id: 4, name: "Smoothie", icon: IMAGES.CATEGORY_IMAGE },
    { id: 5, name: "Tés", icon: IMAGES.CATEGORY_IMAGE },
  ];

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
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 5 }}
        >
          {categories.map((cat) => (
            <CategoryButton
              key={cat.id}
              label={cat.name}
              image={cat.icon}
              onPress={() => router.push('/(mainpages)/home')}
            />
          ))}
        </ScrollView>
      </View>

      <View className="mt-6">
        <Text className="font-poppinsBlack text-lg mb-3">Populares</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 16 }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              category={product.category}
              price={product.price}
              image={product.image}
              Icon={Icon.AddIcon}
              onAdd={() => router.push('/(mainpages)/home')}
            />
          ))}
        </ScrollView>
      </View>

      <View className="mt-6 mb-20">
        <Text className="font-poppinsBlack text-lg mb-3">Favoritos</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 16 }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              category={product.category}
              price={product.price}
              image={product.image}
              Icon={Icon.AddIcon}
               onAdd={() => router.push('/(mainpages)/home')}
            />
          ))}
        </ScrollView>
      </View>
    </Animated.ScrollView>
  );
}
