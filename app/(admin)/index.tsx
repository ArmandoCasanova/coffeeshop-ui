import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { Icon } from '@/constants/images';

interface AdminModuleCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  route: string;
  color: string;
}

export default function AdminHomeScreen() {
  const modules: AdminModuleCard[] = [
    {
      title: 'Productos',
      description: 'Gestionar catálogo de productos',
      icon: <Icon.Coffee width={60} height={60} fill="#5E483C" />,
      route: '/(admin)/products',
      color: '#F5E9D5',
    },
    {
      title: 'Categorías',
      description: 'Administrar categorías de productos',
      icon: <Icon.AddIcon width={60} height={60} fill="#5E483C" />,
      route: '/(admin)/categories',
      color: '#E8D4BD',
    },
    {
      title: 'Ingredientes',
      description: 'Control de inventario y stock',
      icon: <Icon.Star width={60} height={60} fill="#5E483C" />,
      route: '/(admin)/ingredients',
      color: '#DCC4A8',
    },
    {
      title: 'Promociones',
      description: 'Crear y gestionar promociones',
      icon: <Icon.PercentDiscount width={60} height={60} fill="#5E483C" />,
      route: '/(admin)/promotions',
      color: '#D0B493',
    },
  ];

  const handleModulePress = (route: string) => {
    router.push(route as any);
  };

  return (
    <SafeAreaView className="flex-1 bg-cream-100">
      <View className="pt-4">
        <MainPagesHeader title="Administrador" showBackButton={true} />
      </View>

      <ScrollView
        className="flex-1 px-6 mt-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View className="mb-6">
          <Text className="text-brown-800 font-poppinsBold text-xl mb-2">
            Panel de Administración
          </Text>
          <Text className="text-brown-600 font-poppinsMedium text-sm">
            Selecciona un módulo para gestionar
          </Text>
        </View>

        <View className="gap-4">
          {modules.map((module, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleModulePress(module.route)}
              className="bg-white rounded-3xl p-6 shadow-sm"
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

                <View className="flex-1">
                  <Text className="text-brown-800 font-poppinsBold text-lg mb-1">
                    {module.title}
                  </Text>
                  <Text className="text-brown-600 font-poppinsMedium text-sm">
                    {module.description}
                  </Text>
                </View>

                <Icon.ArrowRight width={24} height={24} fill="#8B7355" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View className="mt-8 bg-brown-100 rounded-2xl p-5">
          <Text className="text-brown-800 font-poppinsBold text-base mb-2">
            💡 Información
          </Text>
          <Text className="text-brown-700 font-poppinsMedium text-sm">
            Desde este panel puedes gestionar todo el contenido de la aplicación.
            Asegúrate de revisar los cambios antes de publicarlos.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
