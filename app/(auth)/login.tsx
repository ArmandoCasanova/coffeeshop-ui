

import React, { useEffect, useRef } from "react";
import { View, Text, Image, TouchableOpacity, Animated } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useForm } from "react-hook-form";
import { InputField } from "../../components/InputField";
import { MainButton } from "../../components/MainButton";
import { useRouter } from "expo-router";
import { useLoginMutation } from "@/hooks/auth/useLoginMutation";
import { useSnackbar } from "@/hooks/useSnackbar";
import { getKeyboardSettings } from "@/utils/keyboardUtils";

import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema } from "@/schemas/authSchema"; 
import { TSignInSchema } from "@/models/Auth";

const LoginScreen = () => {
    const router = useRouter();
    const { showSnackbar } = useSnackbar();

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(20)).current;
    const keyboardSettings = getKeyboardSettings();

    const { control, handleSubmit } = useForm<TSignInSchema>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const { mutate: login, isPending } = useLoginMutation();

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

    const onSubmit = (data: TSignInSchema) => {
        login(data);
    };

    const onInvalidForm = () => {
        showSnackbar({
            type: "warning",
            message: "Por favor, completa los campos correctamente.",
        });
    };

    return (
        <Animated.View
            className="flex-1 bg-loginbg"
            style={{
                opacity: fadeAnim,
                transform: [{ translateY }]
            }}
        >
            <KeyboardAwareScrollView
                className="flex-1"
                contentContainerStyle={{ flexGrow: 1, padding: 24, paddingBottom: 40, paddingTop: 0 }}
                {...keyboardSettings}
            >
                <View className="relative items-center h-60">
                    <Image
                        source={require("../../assets/images/granos.png")}
                        className="w-full h-full"
                        style={{ marginLeft: 163 }}
                        resizeMode="contain"
                    />
                </View>

                <View className="flex-1 mt-2">
                    <Text className="font-poppinsBold text-black mb-2" style={{ fontSize: 24, flexWrap: 'wrap' }} numberOfLines={2} adjustsFontSizeToFit>
                        Bienvenido a CoffeApp
                    </Text>
                    <Text className="font-poppinsRegular text-black mb-6" style={{ fontSize: 14, flexWrap: 'wrap' }} numberOfLines={2} adjustsFontSizeToFit>
                        ¡Accede para ordenar y ganar puntos al instante!
                    </Text>

                    <View className="mb-3">
                        <InputField
                            name="email"
                            label=""
                            placeholder="Email"
                            control={control}
                            required={true}
                            isPassword={false}
                        />
                    </View>

                    <View className="mb-2">
                        <InputField
                            name="password"
                            label=""
                            placeholder="Contraseña"
                            control={control}
                            required={true}
                            isPassword={true}
                        />
                    </View>

                    <View className="items-end mb-5">
                        <TouchableOpacity testID="btn-forgot-password" onPress={() => router.push('/(auth)/request-password-reset')}>
                            <Text className="font-poppinsMedium text-brown-300" style={{ fontSize: 13, flexWrap: 'wrap' }} numberOfLines={1}>
                                Forgot password?
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View className="mb-6">
                        <MainButton
                            testID="btn-ingresar"
                            mainText={isPending ? "Cargando..." : "Ingresar"}
                            disabled={isPending}
                            onPress={handleSubmit(onSubmit, onInvalidForm)}
                        />
                    </View>
                </View>

                <View className="mt-auto pt-4">
                    <View className="flex-row items-center justify-center mb-3 w-full">
                        <View className="flex-1 h-0.5 bg-black-40" />
                        <Text className="font-poppinsRegular mx-2 text-black-49 text-sm">Ó</Text>
                        <View className="flex-1 h-0.5 bg-black-40" />
                    </View>

                    <View className="flex-row justify-center items-center flex-wrap px-4">
                        <Text className="font-poppinsMedium text-black-72" style={{ fontSize: 14 }}>
                            ¿No tienes una cuenta?{' '}
                        </Text>
                        <TouchableOpacity onPress={() => router.replace('/(auth)/sign-up')}>
                            <Text className="font-poppinsMedium text-brown-300" style={{ fontSize: 14 }}>
                                Regístrate
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAwareScrollView>
        </Animated.View>
    );
};

export default LoginScreen;