import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  TextInput,
  Animated,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import BackButton from "@/components/BackButton/BackButton";
import { Icon, IMAGES } from "@/constants/images";
import { CoffeeSize } from "@/components/CoffeeSize";
import { CustomizationGroup } from "@/components/CustomizationGroup";
import { OptionButton } from "@/components/OptionButton";
import { QuantitySelector } from "@/components/QuantitySelector";
import { useSnackbar } from "@/hooks/useSnackbar";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";

export default function OrdersScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height } = Dimensions.get("window");
  const { showSnackbar } = useSnackbar();
  const productImage = IMAGES.CUP_OF_COFFEE;
  const productName = "Cappuccino";
  const basePrice = 25.0;
  const productDescription ="Fuera de Italia, el capuchino es una bebida de café que hoy en día se compone típicamente de una sola dosis de espresso y leche caliente, con la superficie cubierta con leche espumosa....Leer más";
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [selectedMilk, setSelectedMilk] = useState("");
  const [considerations, setConsiderations] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [total, setTotal] = useState(basePrice);

  const sizes = ["Alto", "Mediano", "Venti"];
  const milks = ["Entera", "Deslactosada", "Almendras", "Descremada"];
  const options = ["Comun", "Mezcla", "Descafeinado"];

  const sizePrices: Record<string, number> = { Alto: 25, Mediano: 30, Venti: 35 };
  const milkPrices: Record<string, number> = { Entera: 0, Deslactosada: 2, Almendras: 3, Descremada: 1 };
  const optionPrices: Record<string, number> = { Comun: 0, Mezcla: 2, Descafeinado: 3 };

  const getContentAmount = (size: string) => {
    switch (size) {
      case "Alto":
        return "250ml";
      case "Mediano":
        return "350ml";
      case "Venti":
        return "450ml";
      default:
        return "";
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(newQuantity);
  };

  useEffect(() => {
    const sizePrice = selectedSize ? sizePrices[selectedSize] : basePrice;
    const milkPrice = selectedMilk ? milkPrices[selectedMilk] : 0;
    const optionPrice = selectedOption ? optionPrices[selectedOption] : 0;
    setTotal((sizePrice + milkPrice + optionPrice) * quantity);
  }, [selectedSize, selectedMilk, selectedOption, quantity]);

  const handleAction = (action: "cart" | "buy") => {
    if (!selectedSize || !selectedOption || !selectedMilk) {
      showSnackbar({ type: "error", message: "Complete todos los campos requeridos." });
      return;
    }
    if (action === "cart") {
      showSnackbar({ type: "success", message: "Producto agregado correctamente" });
      setSelectedSize("");
      setSelectedMilk("");
      setSelectedOption("");
      setConsiderations("");
      setQuantity(1);
    } else {
      showSnackbar({ type: "success", message: "Comprado" });
      router.push('/(mainpages)/home');
    }
  };

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-cream-100" edges={["left", "right"]}>
      <Animated.ScrollView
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
          <Image
            source={productImage}
            style={{ height: height * 0.22 }}
            resizeMode="contain"
          />
          <View
            style={{
              position: "absolute",
              top: insets.top,
              left: 16,
              zIndex: 10,
            }}
          >
            <BackButton onPress={() => router.back()} color="white" />
          </View>

          <TouchableOpacity
            style={{
              position: "absolute",
              top: insets.top * 1.4,
              right: 16,
              zIndex: 10,
            }}
            onPress={() => console.log("Agregado a favoritos")}
          >
            <Icon.Favorite width={45} height={45} />
          </TouchableOpacity>
        </LinearGradient>

        <View className="w-full px-6 mt-5">
          <View className="flex-row justify-between w-full">
            <Text className="font-poppinsExtraBold text-3xl text-brown-800">{productName}</Text>
            <Text className="font-poppinsMedium text-xl text-brown-800">${basePrice.toFixed(2)}</Text>
          </View>

          <View className="w-full gap-2 mt-4">
            <Text className="text-xl font-poppinsBold text-brown-800">Descripción</Text>
            <Text className="text-sm font-poppinsMedium text-brown-800">{productDescription}</Text>
          </View>

          <Text className="text-xl font-poppinsBold text-brown-800 mt-5">Tamaño</Text>
          <ScrollView
            horizontal
            className="mt-3"
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ alignItems: "center", paddingHorizontal: 2, gap: 20 }}
          >
            {sizes.map((size) => (
              <CoffeeSize
                key={size}
                size={size}
                selected={selectedSize === size}
                onPress={() => setSelectedSize(size)}
                count={sizes.length}
              />
            ))}
          </ScrollView>

          {selectedSize && (
            <View className="flex-row justify-end items-center mt-3 px-5">
              <Text className="font-poppinsBold text-brown-800 text-lg mr-2">Contenido</Text>
              <View className="rounded-full border border-brown-800 px-6 py-1">
                <Text className="text-brown-800 font-poppinsBold">{getContentAmount(selectedSize)}</Text>
              </View>
            </View>
          )}

          <Text className="text-xl font-poppinsBold text-brown-800 mt-5">Leche</Text>
          <ScrollView
            horizontal
            className="mt-3"
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ alignItems: "center", paddingHorizontal: 2, gap: 20 }}
          >
            {milks.map((milk) => (
              <CustomizationGroup
                key={milk}
                size={milk}
                selected={selectedMilk === milk}
                onPress={() => setSelectedMilk(milk)}
                count={milks.length}
              />
            ))}
          </ScrollView>

          <Text className="text-xl font-poppinsBold text-brown-800 mt-5">Tipo de Café</Text>
          <ScrollView
            horizontal
            className="mt-3"
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ alignItems: "center", paddingHorizontal: 2, gap: 20 }}
          >
            {options.map((option) => (
              <OptionButton
                key={option}
                option={option}
                selected={selectedOption === option}
                onPress={() => setSelectedOption(option)}
                count={options.length}
              />
            ))}
          </ScrollView>

          <Text className="text-xl font-poppinsBold text-brown-800 mt-5">Consideraciones</Text>
          <TextInput
            className="border border-gray-400 rounded-lg mt-2 px-4 py-2 text-brown-800 font-poppinsMedium h-24"
            placeholder="Escribe tus consideraciones..."
            value={considerations}
            onChangeText={setConsiderations}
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
            onPress={() => handleAction("cart")}
            className="rounded-full bg-gray-100 py-4 items-center w-6/12"
          >
            <Text className="font-poppinsMedium text-brown-800">Añadir al carrito</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => handleAction("buy")}
            className="rounded-full bg-brown-400   py-4 items-center w-6/12"
          >
            <Text className="font-poppinsMedium text-white">Comprar ahora</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
