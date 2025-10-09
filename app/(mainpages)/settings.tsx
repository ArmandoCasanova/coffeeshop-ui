
import React, { useState } from 'react';
import { View, Text, ScrollView, useWindowDimensions, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { BackButton } from '@/components/BackButton';
import MultipleButtonContainer, { ButtonItem } from '@/components/MultipleButtonContainer';
import ToggleSwitch from '@/components/ToggleSwitch';
import { Icon } from '@/constants/images';

export default function SettingsScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const accountButtons: ButtonItem[] = [
    {
      id: 'profile',
      title: 'Editar perfil y contraseña',
      icon: <Icon.ProfileSettings width={32} height={32} />,
      onPress: () => router.push('/(mainpages)/profile/edit-profile'),
    },
    {
      id: 'notifications',
      title: 'Notificaciones',
      icon: <Icon.NotificatioIcon width={32} height={32} />,
      rightComponent: (
        <ToggleSwitch 
          initialValue={notificationsEnabled}
          onToggle={setNotificationsEnabled}
        />
      ),
    },
  ];

  const supportButtons: ButtonItem[] = [
    {
      id: 'cards',
      title: 'Mis tarjetas',
      icon: <Icon.Card width={32} height={32} />,
      onPress: () => {
        // Navigate to cards screen
        console.log('Navigate to cards');
      },
    },
    {
      id: 'help',
      title: 'Ayuda y soporte',
      icon: <Icon.Help width={32} height={32} />,
      onPress: () => {
        // Navigate to help screen
        console.log('Navigate to help');
      },
    },
    {
      id: 'terms',
      title: 'Términos y políticas',
      icon: <Icon.Info width={32} height={32} />,
      onPress: () => {
        // Navigate to terms screen
        console.log('Navigate to terms');
      },
    },
  ];

  const actionButtons: ButtonItem[] = [
    {
      id: 'report',
      title: 'Reportar un problema',
      icon: <Icon.Report width={32} height={32} />,
      onPress: () => {
        // Navigate to report screen
        console.log('Navigate to report');
      },
    },
    {
      id: 'logout',
      title: 'Salir',
      icon: <Icon.Logout width={32} height={32} />,
      onPress: () => {
        // Handle logout
        router.replace('/(auth)/login');
      },
    },
  ];

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F2E7" />
      <View className="flex-1 bg-cream-100">
        <ScrollView 
          className="flex-1"
          contentContainerStyle={{ 
            paddingBottom: Math.max(120, height * 0.14),
            minHeight: height,
            flexGrow: 1
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View 
            className="flex-row items-center"
            style={{ 
              paddingTop: height * 0.067,
              marginBottom: height * 0.022,
              paddingHorizontal: Math.max(16, width * 0.04)
            }}
          >
            <BackButton onPress={() => router.back()} />
            <View className="flex-1 items-center">
              <Text 
                className="font-poppinsBlack text-brown-800"
                numberOfLines={1}
                adjustsFontSizeToFit={true}
                minimumFontScale={0.8}
                style={{ 
                  fontSize: Math.min(width * 0.082, 32),
                  lineHeight: Math.min(width * 0.123, 48)
                }}
              >
                Ajustes
              </Text>
            </View>
            <View style={{ width: 57 }} />
          </View>

          {/* Account Section */}
          <Text 
            className="font-poppinsBold text-brown-800 mb-4"
            numberOfLines={1}
            adjustsFontSizeToFit={true}
            minimumFontScale={0.8}
            style={{ 
              fontSize: Math.min(width * 0.048, 19),
              lineHeight: Math.min(width * 0.058, 23),
              paddingHorizontal: Math.max(16, width * 0.08),
              marginTop: height * 0.01
            }}
          >
            Cuenta
          </Text>

          {/* Account Buttons */}
          <MultipleButtonContainer buttons={accountButtons} />

          {/* Support Section */}
          <Text 
            className="font-poppinsBold text-brown-800 mb-4"
            numberOfLines={1}
            adjustsFontSizeToFit={true}
            minimumFontScale={0.8}
            style={{ 
              fontSize: Math.min(width * 0.048, 19),
              lineHeight: Math.min(width * 0.058, 23),
              paddingHorizontal: Math.max(16, width * 0.08),
              marginTop: Math.max(24, height * 0.025)
            }}
          >
            Soporte y acerca de
          </Text>

          {/* Support Buttons */}
          <MultipleButtonContainer buttons={supportButtons} />

          {/* Actions Section */}
          <Text 
            className="font-poppinsBold text-brown-800 mb-4"
            numberOfLines={1}
            adjustsFontSizeToFit={true}
            minimumFontScale={0.8}
            style={{ 
              fontSize: Math.min(width * 0.048, 19),
              lineHeight: Math.min(width * 0.058, 23),
              paddingHorizontal: Math.max(16, width * 0.08),
              marginTop: Math.max(24, height * 0.025)
            }}
          >
            Acciones
          </Text>

          {/* Action Buttons */}
          <MultipleButtonContainer buttons={actionButtons} />
        </ScrollView>
      </View>
    </>
  );
}
