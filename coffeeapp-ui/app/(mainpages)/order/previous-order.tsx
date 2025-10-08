import { useForm } from "react-hook-form";
import { IMAGES } from "@/constants/images";
import React, { useEffect, useState } from "react";
import { MainButton } from "@/components/MainButton";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  useWindowDimensions,
  Keyboard,
  ScrollView,
} from "react-native";
import InputField from "@/components/InputField/InputField";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackButton } from "@/components/BackButton";
import { router } from "expo-router";
import {MainPagesHeader} from '@/components/MainPagesHeader';

function PreviousOrder() {
  const { height } = useWindowDimensions();
  const isCompactView = height < 700 || (Platform.OS === 'android');
  const titleClasses = isCompactView ? 'text-2xl mb-4' : 'text-4xl mb-6';
  const subtitleClasses = isCompactView ? 'text-base mb-4' : 'text-lg mb-8';
  const imageHeight = isCompactView ? height * 0.18 : height * 0.25;

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-cream-100"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView className="flex-1">
        <View className="pt-4">
          <MainPagesHeader />
        </View>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1}}
          keyboardShouldPersistTaps="handled"
          className="flex-1 mt-4"
        >
            <View className="items-center mb-6 px-4">
              <Text className="text-brown-800 font-poppinsBold text-4xl">
                Tu pedido anterior
              </Text>
            </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

export default PreviousOrder;