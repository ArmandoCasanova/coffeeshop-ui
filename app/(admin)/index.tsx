import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Icon } from "@/constants/images";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/context/AuthProvider";

interface AdminModuleCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  route: string;
  color: string;
}

export default function AdminHomeScreen() {
  const { logout } = useAuth();

  const modules: AdminModuleCard[] = [
    {
      title: "Productos",
      description: "Gestionar catálogo de productos",
      icon: <Icon.Coffee width={60} height={60} fill="#5E483C" />,
      route: "/(admin)/products",
      color: "#F5E9D5",
    },
    {
      title: "Categorías",
      description: "Administrar categorías de productos",
      icon: <Icon.AddIcon width={60} height={60} fill="#5E483C" />,
      route: "/(admin)/categories",
      color: "#E8D4BD",
    },
    {
      title: "Ingredientes",
      description: "Control de inventario y stock",
      icon: <Icon.Star width={60} height={60} fill="#5E483C" />,
      route: "/(admin)/ingredients",
      color: "#DCC4A8",
    },
    {
      title: "Promociones",
      description: "Crear y gestionar promociones",
      icon: <Icon.PercentDiscount width={60} height={60} fill="#5E483C" />,
      route: "/(admin)/promotions",
      color: "#D0B493",
    },
  ];

  const handleModulePress = (route: string) => {
    router.push(route as any);
  };

  const handleSignOut = () => {
    try {
      logout();
      router.replace("/(auth)/login");
    } catch (e) {
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-cream-100" edges={["top"]}>
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <View className="pt-4 px-6">
          <View className="flex-row justify-between items-center flex-wrap">
            <View className="flex-1 mr-4">
              <Text 
                className="text-brown-800 font-poppinsBold" 
                style={{ fontSize: 24, flexWrap: 'wrap' }}
                numberOfLines={2}
                adjustsFontSizeToFit
              >
                Administrador
              </Text>
              <Text 
                className="text-brown-600 font-poppinsMedium mt-1"
                style={{ fontSize: 14 }}
                numberOfLines={1}
              >
                Panel de gestión
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleSignOut}
              className="bg-cream-200 rounded-xl p-3"
              activeOpacity={0.7}
            >
              <Ionicons name="log-out-outline" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        <View className="px-6 mt-6">
          <View className="gap-4 w-full">
            {modules.map((module, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleModulePress(module.route)}
                className="bg-white rounded-3xl p-6 shadow-sm w-full"
                activeOpacity={0.7}
                style={{
                  borderLeftWidth: 6,
                  borderLeftColor: module.color,
                }}
              >
                <View className="flex-row items-center">
                  <View
                    className="w-20 h-20 rounded-2xl items-center justify-center mr-4"
                    style={{ backgroundColor: module.color }}
                  >
                    {module.icon}
                  </View>

                  <View className="flex-1 flex-shrink mr-2">
                    <Text 
                      className="text-brown-800 font-poppinsBold mb-1"
                      style={{ fontSize: 16, flexWrap: 'wrap' }}
                      numberOfLines={2}
                    >
                      {module.title}
                    </Text>
                    <Text 
                      className="text-brown-600 font-poppinsMedium"
                      style={{ fontSize: 13, flexWrap: 'wrap' }}
                      numberOfLines={2}
                    >
                      {module.description}
                    </Text>
                  </View>

                  <Icon.ArrowRight width={24} height={24} fill="#8B7355" />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View className="bg-brown-100 rounded-2xl p-5 mt-6">
            <Text 
              className="text-brown-800 font-poppinsBold mb-2"
              style={{ fontSize: 16 }}
            >
              Información
            </Text>
            <Text 
              className="text-brown-700 font-poppinsMedium"
              style={{ fontSize: 13, flexWrap: 'wrap' }}
            >
              Desde este panel puedes gestionar todo el contenido de la aplicación. Asegúrate de revisar los cambios antes de publicarlos.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
