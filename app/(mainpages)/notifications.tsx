import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';

// Components
import BackButton from '@/components/BackButton/BackButton';
import NotificationCard from '@/components/NotificationCard/NotificationCard';
import Navbar from '@/components/Navbar/Navbar';
import type { Notification } from '@/components/NotificationCard';

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'promotion',
    title: '¡2×1 en Frappés!',
    message: 'Aprovecha hoy nuestro 2×1 en todos los Frappés tamaño grande.',
    timeAgo: 'Hace 10 minutos',
    isRead: false,
  },
  {
    id: '2',
    type: 'success',
    title: 'Compra exitosa',
    message: 'Tu orden esta en preparación. Total: $79.99 MXN',
    timeAgo: 'Hace 27 min',
    isRead: false,
  },
  {
    id: '3',
    type: 'error',
    title: 'Pago rechazado',
    message: 'No pudimos procesar tu pago. Por favor, intenta con otra tarjeta.',
    timeAgo: 'Hace 1 hora',
    isRead: false,
  },
  {
    id: '4',
    type: 'points',
    title: '¡Nuevos puntos!',
    message: 'Acumulaste puntos con tu ultima compra. ¡Sigue asi!',
    timeAgo: 'Hace 1 dia',
    isRead: true,
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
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
  }, [fadeAnim, translateY]);

  const handleNotificationPress = (notification: Notification) => {
    console.log('Notification pressed:', notification);
    // Aquí puedes agregar lógica para manejar el tap en las notificaciones
  };

  const handleBackPress = () => {
    router.back();
  };

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F2E7" />
      <Animated.ScrollView
        className="flex-1 bg-cream-100 p-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120
        }}
        style={{
          opacity: fadeAnim,
          transform: [{ translateY }]
        }}
      >
        <View className="flex-row mt-10 items-center justify-between">
          <BackButton onPress={handleBackPress} />
          <View className="flex-1 items-center">
            <Text className="font-poppinsBlack text-brown-800 text-2xl">
              Notificaciones
            </Text>
          </View>
          <View style={{ width: 57 }} />
        </View>

        {/* Notifications List */}
        <View className="-mx-6 mt-6">
          {mockNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onPress={handleNotificationPress}
            />
          ))}
          
          {/* Empty state if no notifications */}
          {mockNotifications.length === 0 && (
            <View className="flex-1 items-center justify-center py-20">
              <Text 
                className="text-lg text-[#A7A4A4] text-center"
                style={{ fontFamily: 'Inter' }}
              >
                No tienes notificaciones
              </Text>
            </View>
          )}
        </View>
      </Animated.ScrollView>

      {/* Bottom Navigation */}
      <View className="absolute bottom-0 left-0 right-0">
        <Navbar 
          selected="profile" 
          onTabPress={(tab) => {
            if (tab === 'home') router.push('/(mainpages)/home');
            else if (tab === 'wallet') router.push('/(mainpages)/wallet');
            else if (tab === 'order') router.push('/(mainpages)/orders');
            else if (tab === 'profile') router.push('/(mainpages)/settings');
          }}
        />
      </View>
    </>
  );
}