import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StatusBar,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import BackButton from '@/components/BackButton/BackButton';
import NotificationCard from '@/components/NotificationCard/NotificationCard';
import { useGetNotifications } from '@/hooks/notifications/useGetNotifications';
import { useMarkRead } from '@/hooks/notifications/useMarkRead';
import Navbar from '@/components/Navbar/Navbar';
import { Icon } from '@/constants/images';
import type { Notification } from '@/components/NotificationCard';

// Use real notifications from backend

export default function NotificationsScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  const page = 1;
  const { data, isLoading, isError } = useGetNotifications(page, 20);
  const markReadMutation = useMarkRead();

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
    // Mark single notification as read and keep UI updated
    if (!notification.isRead) {
      markReadMutation.mutate([notification.id]);
    }
    // Future: navigate to detail depending on notification.raw.data
    console.log('Notification pressed:', notification);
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

        <View className="-mx-6 mt-6">
          {isLoading && (
            <View className="flex-1 items-center justify-center py-20">
              <Text className="text-lg text-[#A7A4A4] text-center" style={{ fontFamily: 'Inter' }}>
                Cargando notificaciones...
              </Text>
            </View>
          )}

          {!isLoading && isError && (
            <View className="flex-1 items-center justify-center py-20">
              <Text className="text-lg text-[#A7A4A4] text-center" style={{ fontFamily: 'Inter' }}>
                Error al cargar notificaciones
              </Text>
            </View>
          )}

          {!isLoading && data?.notifications.length === 0 && (
            <View className="flex-1 items-center justify-center py-20">
              <View className="mb-6">
                <Icon.CheckTask width={120} height={120} fill="#50A078" />
              </View>
              <Text className="text-xl text-[#4A2505] text-center font-bold" style={{ fontFamily: 'Inter' }}>
                ¡Estás al día!
              </Text>
              <Text className="text-lg text-[#A7A4A4] text-center mt-2" style={{ fontFamily: 'Inter' }}>
                No tienes notificaciones
              </Text>
            </View>
          )}

          {!isLoading && data?.notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onPress={handleNotificationPress}
            />
          ))}
        </View>
      </Animated.ScrollView>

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