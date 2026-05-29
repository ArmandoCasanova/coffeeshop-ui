import { Stack, useFocusEffect } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import poppinsFonts from "@/constants/fonts";
import { useEffect, useCallback } from "react";
import { SnackbarProvider, AuthProvider } from "@/context";
import { CartProvider } from "@/context/CartContext";
import * as NavigationBar from "expo-navigation-bar";
import { StatusBar } from "react-native";
import { queryClient } from "@/config/reactQuery";
import { initSentry } from "@/config/sentry";
import { logger } from "@/utils/logger";
import "react-native-reanimated";
import "../global.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StripeProvider } from '@stripe/stripe-react-native';

if (!__DEV__) {
  initSentry();
}

export default function RootLayout() {
  const [loaded] = useFonts(poppinsFonts);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  useFocusEffect(
    useCallback(() => {
      const setupBars = async () => {
        await NavigationBar.setButtonStyleAsync("dark");
      };

      setupBars();

      return () => {};
    }, []),
  );

  if (!loaded) {
    return null;
  }

  const publishableKey = process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || "";

  return (
    <StripeProvider
      publishableKey={publishableKey}
      urlScheme="coffeeapp"
      merchantIdentifier="merchant.com.coffeeapp.mobile"
    >
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <CartProvider>
            <SnackbarProvider>
              <StatusBar barStyle="dark-content" backgroundColor="transparent" />
              <Stack>
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                <Stack.Screen name="(mainpages)" options={{ headerShown: false }} />
                <Stack.Screen name="(admin)" options={{ headerShown: false }} />
              </Stack>
            </SnackbarProvider>
          </CartProvider>
        </AuthProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
    </StripeProvider>
    
  );
}