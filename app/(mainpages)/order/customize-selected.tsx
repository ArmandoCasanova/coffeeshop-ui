import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  TextInput,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter, useLocalSearchParams, useFocusEffect } from "expo-router";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import BackButton from "@/components/BackButton/BackButton";
import { Icon, IMAGES } from "@/constants/images";
import { CustomizationGroup } from "@/components/CustomizationGroup";
import { QuantitySelector } from "@/components/QuantitySelector";
import { useSnackbar } from "@/hooks/useSnackbar";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthProvider";
import { LinearGradient } from "expo-linear-gradient";
import { TCustomizedProduct, TOrderItemCustomization, TCustomizationOption, TCustomizationGroup, TProduct } from "@/models/Product";
import { PRODUCTS_SERVICE } from "@/services/products";
import { useAddFavorite } from "@/hooks/products/useAddFavorite";
import { useRemoveFavorite } from "@/hooks/products/useRemoveFavorite";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export default function CustomizeSelectedScreen() {
  const router = useRouter();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const { height } = Dimensions.get("window");
  const { showSnackbar } = useSnackbar();
  const { product: productParam } = useLocalSearchParams<{ product: string }>();
  
  const queryClient = useQueryClient();
  const addFavoriteMutation = useAddFavorite();
  const removeFavoriteMutation = useRemoveFavorite();

  const product: TProduct | null = productParam ? JSON.parse(productParam) : null;

  // Usar query para mantener el estado de favoritos sincronizado
  const { data: favoriteStatus, refetch: refetchFavoriteStatus } = useQuery({
    queryKey: ['is-favorite', user?.userId, product?.product_id],
    queryFn: async () => {
      if (!user || !product) return { is_favorite: false };
      const result = await PRODUCTS_SERVICE.checkIsFavorite(user.userId, product.product_id);
      return result;
    },
    enabled: !!user && !!product,
    staleTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
  });

  const isFavorite = favoriteStatus?.is_favorite ?? false;

  const [selectedOptions, setSelectedOptions] = useState<Record<string, { group: TCustomizationGroup; option: TCustomizationOption }>>({});
  const [considerations, setConsiderations] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [total, setTotal] = useState(0);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  const scrollViewRef = useRef<ScrollView>(null);
  
  const { width } = Dimensions.get("window");
  const gradientHeight = height * 0.35 + insets.top;
  const imageSize = Math.min(width * 0.6, gradientHeight * 0.6);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, translateY]);

  useEffect(() => {
    if (!product) return;
    const basePrice = Number(product.base_price);
    const customizationCosts = Object.values(selectedOptions).reduce(
      (sum, selected) => sum + selected.option.extra_cost,
      0
    );
    setTotal((basePrice + customizationCosts) * quantity);
  }, [product, selectedOptions, quantity]);

  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(newQuantity);
  };

  const handleOptionSelect = (groupName: string, group: TCustomizationGroup, option: TCustomizationOption) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [groupName]: { group, option },
    }));
  };

  const buildCustomizedProduct = (): TCustomizedProduct => {
    if (!product) throw new Error("Product not loaded");
    const customizations: TOrderItemCustomization[] = Object.values(selectedOptions).map(
      ({ group, option }) => ({
        option_id: option.option_id,
        option_name: option.name,
        group_name: group.display_name,
        extra_cost_at_purchase: option.extra_cost,
      })
    );
    return {
      product_id: product.product_id,
      product_name: product.name,
      product_image: product.image_url,
      quantity,
      base_price: Number(product.base_price),
      price_at_purchase: total / quantity,
      details: considerations.trim() ? considerations.trim() : null,
      customizations,
    };
  };

  const handleAction = (action: "cart" | "buy") => {
    if (!product) return;
    const customizationGroups = product.customization_details_json || {};
    const availableGroupNames = Object.keys(customizationGroups);
    const selectedGroupNames = Object.keys(selectedOptions);
    const missingGroups = availableGroupNames.filter((name) => !selectedGroupNames.includes(name));

    if (missingGroups.length > 0) {
      const missingDisplayNames = missingGroups.map((name) => {
        const group = customizationGroups[name] as TCustomizationGroup;
        return group?.display_name || name;
      });
      showSnackbar({
        type: "error",
        message: `Por favor selecciona: ${missingDisplayNames.join(", ")}`,
      });
      return;
    }

    const customizedProduct = buildCustomizedProduct();

    if (action === "cart") {
      addToCart(customizedProduct);
      showSnackbar({ type: "success", message: "Producto agregado al carrito" });
      setSelectedOptions({});
      setConsiderations("");
      setQuantity(1);
      router.push("/(mainpages)/orders");
    } else {
      addToCart(customizedProduct);
      showSnackbar({ type: "success", message: "Procesando compra..." });
      router.push("/(mainpages)/order/complete-order");
    }
  };

  const handleToggleFavorite = async () => {
    if (!user || !product) {
      showSnackbar({ type: "error", message: "Debes iniciar sesión para agregar favoritos" });
      return;
    }

    try {
      if (isFavorite) {
        await removeFavoriteMutation.mutateAsync({
          userId: user.userId,
          productId: product.product_id
        });
        await refetchFavoriteStatus();
        showSnackbar({ type: "success", message: "Producto eliminado de favoritos" });
      } else {
        await addFavoriteMutation.mutateAsync({
          userId: user.userId,
          productId: product.product_id
        });
        await refetchFavoriteStatus();
        showSnackbar({ type: "success", message: "Producto agregado a favoritos" });
      }
    } catch (error) {
      showSnackbar({ type: "error", message: "Error al actualizar favoritos" });
    }
  };

  const renderCustomizationGroup = (groupName: string, group: TCustomizationGroup) => {
    const selected = selectedOptions[groupName];

    return (
      <View key={groupName} className="mt-5">
        <Text className="text-xl font-poppinsBold text-brown-800">{group.display_name}</Text>
        <ScrollView
          horizontal
          className="mt-3"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ alignItems: "center", paddingHorizontal: 2, gap: 20 }}
        >
          {group.options.map((option) => (
            <CustomizationGroup
              key={option.option_id}
              size={option.name}
              selected={selected?.option.option_id === option.option_id}
              onPress={() => handleOptionSelect(groupName, group, option)}
              count={group.options.length}
            />
          ))}
        </ScrollView>
        {selected && selected.option.extra_cost > 0 && (
          <Text className="text-sm font-poppinsMedium text-brown-600 mt-2 px-2">
            +${selected.option.extra_cost.toFixed(2)}
          </Text>
        )}
      </View>
    );
  };

  if (!product) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100 justify-center items-center px-6">
        <Text className="font-poppinsBold text-brown-800 text-xl mt-4">Error al cargar producto</Text>
        <Text className="font-poppinsMedium text-brown-600 text-center mt-2">
          No se pudo encontrar el producto
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-brown-400 rounded-full px-8 py-3 mt-6"
        >
          <Text className="font-poppinsMedium text-white">Volver</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const customizationGroups = product.customization_details_json || {};
  const hasCustomizations = Object.keys(customizationGroups).length > 0;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <SafeAreaView className="flex-1 bg-cream-100" edges={["left", "right"]}>
        <Animated.ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          style={{ opacity: fadeAnim, transform: [{ translateY }] }}
          contentContainerStyle={{ paddingBottom: height * 0.04 }}
        >
        <LinearGradient
          colors={["#D19C6B", "#3B1E10"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={{
            width: "100%",
            height: height * 0.35 + insets.top, 
            borderBottomLeftRadius: 30,
            borderBottomRightRadius: 30,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View style={{ width: imageSize, height: imageSize, borderRadius: 18, overflow: 'hidden', backgroundColor: '#ffffff' }}>
            <Image
              source={product.image_url ? { uri: product.image_url } : IMAGES.CUP_OF_COFFEE}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          </View>
          <View style={{ position: "absolute", top: insets.top, left: 16, zIndex: 10 }}>
            <BackButton onPress={() => router.back()} color="white" />
          </View>

          <TouchableOpacity
            style={{ 
              position: "absolute", 
              top: insets.top * 1.4, 
              right: 16, 
              zIndex: 10,
              opacity: isFavorite ? 1 : 0.8
            }}
            onPress={handleToggleFavorite}
            disabled={addFavoriteMutation.isPending || removeFavoriteMutation.isPending}
          >
            {isFavorite ? (
              <Icon.FavoriteFilled width={45} height={45} />
            ) : (
              <Icon.Favorite width={45} height={45} />
            )}
          </TouchableOpacity>
        </LinearGradient>

        <View className="w-full px-6 mt-5">
          <View className="flex-row justify-between w-full">
            <Text className="font-poppinsExtraBold text-3xl text-brown-800">{product.name}</Text>
            <Text className="font-poppinsMedium text-xl text-brown-800">
              ${Number(product.base_price).toFixed(2)}
            </Text>
          </View>

          <View className="w-full gap-2 mt-4">
            <Text className="text-xl font-poppinsBold text-brown-800">Descripción</Text>
            <Text className="text-sm font-poppinsMedium text-brown-600">
              {product.description || "Sin descripción"}
            </Text>
          </View>

          {hasCustomizations ? (
            Object.entries(customizationGroups).map(([groupName, group]) =>
              renderCustomizationGroup(groupName, group as TCustomizationGroup)
            )
          ) : (
            <View className="mt-5">
              <Text className="text-lg font-poppinsMedium text-brown-600 text-center">
                Este producto no tiene opciones de personalización
              </Text>
            </View>
          )}

          <Text className="text-xl font-poppinsBold text-brown-800 mt-5">Consideraciones</Text>
          <TextInput
            className="border border-gray-400 rounded-lg mt-2 px-4 py-2 text-brown-800 font-poppinsMedium h-24"
            placeholder="Escribe tus consideraciones..."
            value={considerations}
            onChangeText={setConsiderations}
            onFocus={() => {
              setTimeout(() => {
                scrollViewRef.current?.scrollToEnd({ animated: true });
              }, 100);
            }}
            multiline
            numberOfLines={7}
            textAlignVertical="top"
          />
        </View>
      </Animated.ScrollView>

      <View
        className="bottom-0 left-0 right-0 bg-white rounded-t-3xl px-6 py-8"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 6,
        }}
      >
        <View className="flex-row justify-between items-center mb-5">
          <Text className="font-poppinsBold text-2xl text-brown-800">Total: ${total.toFixed(2)}</Text>
          <QuantitySelector initialQuantity={quantity} onQuantityChange={handleQuantityChange} />
        </View>

        <View className="flex-row justify-between gap-3 mb-3">
          <TouchableOpacity
            testID="btn-anadir-carrito"
            onPress={() => handleAction("cart")}
            className="rounded-full bg-gray-100 py-4 items-center w-6/12"
          >
            <Text className="font-poppinsMedium text-brown-800">Añadir al carrito</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            testID="btn-comprar-ahora"
            onPress={() => handleAction("buy")}
            className="rounded-full bg-brown-400   py-4 items-center w-6/12"
          >
            <Text className="font-poppinsMedium text-white">Comprar ahora</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
    </KeyboardAvoidingView>
  );
}