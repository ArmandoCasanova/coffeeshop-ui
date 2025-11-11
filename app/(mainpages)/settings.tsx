import React, { useState, useEffect, useRef } from "react";
import { View, Text, StatusBar, Animated } from "react-native";
import { useRouter } from "expo-router";
import { BackButton } from "@/components/BackButton";
import MultipleButtonContainer, {
  ButtonItem,
} from "@/components/MultipleButtonContainer";
import ToggleSwitch from "@/components/ToggleSwitch";
import { Icon } from "@/constants/images";
import { MainPagesHeader } from "@/components/MainPagesHeader";
import { InfoModal } from "@/components/Modal";
import { useSnackbar } from "@/hooks/useSnackbar";
import { APP_INFO, ModalType } from "@/constants/appInfo";

export default function SettingsScreen() {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [activeModal, setActiveModal] = useState<ModalType | null>(null);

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

  const handleReportSubmit = (message: string) => {
    showSnackbar({ 
      type: "success", 
      message: "Reporte enviado exitosamente" 
    });
  };

  const accountButtons: ButtonItem[] = [
    {
      id: "profile",
      title: "Editar perfil y contraseña",
      icon: <Icon.ProfileSettings width={32} height={32} />,
      onPress: () => router.push("/(mainpages)/profile/edit-profile"),
    },
    {
      id: "notifications",
      title: "Notificaciones",
      icon: <Icon.NotificatioIcon width={32} height={32} />,
      onPress: () => router.push("/(mainpages)/notifications"),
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
      id: "cards",
      title: "Mis tarjetas",
      icon: <Icon.Card width={32} height={32} />,
      onPress: () => router.push({ pathname: '/(mainpages)/wallet', params: { option: 'cards' } } as any),
    },
    {
      id: "help",
      title: "Ayuda y soporte",
      icon: <Icon.Help width={32} height={32} />,
      onPress: () => setActiveModal('help'),
    },
    {
      id: "terms",
      title: "Términos y políticas",
      icon: <Icon.Info width={32} height={32} />,
      onPress: () => setActiveModal('terms'),
    },
  ];

  const actionButtons: ButtonItem[] = [
    {
      id: "report",
      title: "Reportar un problema",
      icon: <Icon.Report width={32} height={32} />,
      onPress: () => setActiveModal('report'),
    },
    {
      id: "logout",
      title: "Salir",
      icon: <Icon.Logout width={32} height={32} />,
      onPress: () => {
        router.replace("/(auth)/login");
      },
    },
  ];

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F2E7" />
      <Animated.ScrollView
        className="flex-1 bg-cream-100 p-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        style={{
          opacity: fadeAnim,
          transform: [{ translateY }],
        }}
      >
        <View className="mt-4 pt-4">
          <MainPagesHeader title={"Ajustes"} showBackButton={false} />
        </View>

        <Text className="font-poppinsBold text-brown-800 text-lg mt-6 mb-3">
          Cuenta
        </Text>

        <MultipleButtonContainer buttons={accountButtons} />

        <Text className="font-poppinsBold text-brown-800 text-lg mt-6 mb-3">
          Soporte y acerca de
        </Text>

        <MultipleButtonContainer buttons={supportButtons} />

        <Text className="font-poppinsBold text-brown-800 text-lg mt-6 mb-3">
          Acciones
        </Text>

        <MultipleButtonContainer buttons={actionButtons} />
      </Animated.ScrollView>

      {activeModal && (
        <InfoModal 
          visible={true}
          onClose={() => setActiveModal(null)}
          config={APP_INFO[activeModal]}
          onSubmit={activeModal === 'report' ? handleReportSubmit : undefined}
        />
      )}
    </>
  );
}
