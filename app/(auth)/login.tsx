// Archivo: LoginScreen.tsx

import React from "react";
import { View, Text, Image, Dimensions, TouchableOpacity } from "react-native";
import { useForm } from "react-hook-form";
import { InputField } from "../../components/InputField";
import { MainButton } from "../../components/MainButton";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useLoginMutation } from "@/hooks/auth/useLoginMutation";
import { useSnackbar } from "@/hooks/useSnackbar";

// ✨ 1. Importa lo necesario para la validación
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema } from "@/schemas/authSchema"; // Asegúrate que la ruta sea correcta
import { TSignInSchema } from "@/models/Auth";     // Asegúrate que la ruta sea correcta

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const LoginScreen = () => {
    const router = useRouter();
    const { showSnackbar } = useSnackbar();

    // ✨ 2. Configura useForm para que use tu schema de Zod
    const { control, handleSubmit } = useForm<TSignInSchema>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const { mutate: login, isPending } = useLoginMutation();

    // Esta función solo se llama si la validación es exitosa
    const onSubmit = (data: TSignInSchema) => {
        login(data);
    };

    // ✨ 3. Crea la función para cuando la validación falla
    const onInvalidForm = () => {
        showSnackbar({
            type: "warning",
            message: "Por favor, completa los campos correctamente.",
        });
    };

    return (
        <SafeAreaView className="flex-1 bg-loginbg" style={{ borderRadius: 20, position: 'relative' }}>
            {(() => {
                const baseW = 414.13;
                const baseH = 896;
                const px = (val: number) => SCREEN_WIDTH * (val / baseW);
                const py = (val: number) => SCREEN_HEIGHT * (val / baseH);

                const imgWidth = px(280);
                const imgHeight = px(280);
                const top = py(0);
                const left = (SCREEN_WIDTH - imgWidth + px(134)) / 2;
                return (
                    <View style={{ position: "absolute", top, left, zIndex: 1, width: imgWidth, height: imgHeight }}>
                        <Image
                            source={require("../../assets/images/granos.png")}
                            style={{ width: imgWidth, height: imgHeight }}
                            resizeMode="contain"
                        />
                    </View>
                );
            })()}


            {(() => {
                const baseW = 414.13;
                const baseH = 896;
                const px = (val: number) => SCREEN_WIDTH * (val / baseW);
                const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
                return (
                    <View style={{
                        position: 'absolute',
                        top: py(230.32),
                        left: px(0),
                        width: px(414.13),
                        backgroundColor: "transparent",
                        zIndex: 2,
                    }}>
                        <Text className="font-poppinsBold" style={{
                            fontSize: px(22.25),
                            lineHeight: px(30),
                            color: '#000',
                            marginLeft: px(32.9),
                            marginBottom: py(1)
                        }}>
                            Coffe Shop
                        </Text>
                        <Text className="font-poppinsRegular" style={{
                            fontSize: px(12.57),
                            lineHeight: px(19),
                            color: '#000',
                            marginLeft: px(32.9),
                            width: px(294.15),
                            marginBottom: py(20)
                        }}>
                            Lorem ipsum is simply dummy text of the printing and typesetting industry.
                        </Text>


                        <View style={{ marginBottom: py(12), marginLeft: px(32.9), width: px(349.3) }}>
                            <InputField
                                name="email"
                                label=""
                                placeholder="Email"
                                control={control}
                                required={true}
                                isPassword={false}
                            />
                        </View>

                        <View style={{ marginBottom: py(8), marginLeft: px(32.9), width: px(349.3) }}>
                            <InputField
                                name="password"
                                label=""
                                placeholder="Contraseña"
                                control={control}
                                required={true}
                                isPassword={true}
                            />
                        </View>


                        <View style={{ alignItems: "flex-end", marginBottom: py(18), marginRight: px(32.9), width: px(349.3) }}>
                            <TouchableOpacity onPress={() => router.push('/(auth)/request-password-reset')}>
                                <Text className="font-poppinsMedium" style={{
                                    fontSize: px(12.57),
                                    lineHeight: px(19),
                                    color: '#9C6C44',
                                }}>Forgot password?</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={{ marginBottom: py(60), marginLeft: px(33), width: px(349.3) }}>
                            {/* ✨ 4. Actualiza el onPress para manejar validación */}
                            <MainButton
                                mainText={isPending ? "Cargando..." : "Ingresar"}
                                disabled={isPending}
                                onPress={handleSubmit(onSubmit, onInvalidForm)}
                            />
                        </View>
                    </View>
                );
            })()}


            {(() => {
                const baseW = 414.13;
                const baseH = 896;
                const px = (val: number) => SCREEN_WIDTH * (val / baseW);
                const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
                return (
                    <View style={{ position: 'absolute', left: 0, bottom: py(40), width: px(414.13), alignItems: 'center', zIndex: 3 }}>

                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: px(328.02), height: py(25) }}>
                            <View style={{ width: px(116.11), height: 0, borderTopWidth: 2, borderColor: "#0006" }} />
                            <Text className="font-poppinsRegular mx-2" style={{
                                fontSize: px(16.45),
                                lineHeight: px(25),
                                color: 'rgba(0,0,0,0.49)'
                            }}>Ó</Text>
                            <View style={{ width: px(131.59), height: 0, borderTopWidth: 2, borderColor: "#0006" }} />
                        </View>

                        <View className="flex-row justify-center items-center">
                            <Text className="font-poppinsMedium text-black-72 text-sm">
                                ¿No tienes una cuenta? 
                            </Text>
                            <TouchableOpacity onPress={() => router.replace('/(auth)/sign-up')}>
                                <Text className="font-poppinsMedium text-brown-300 text-sm">
                                    Regístrate
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                );
            })()}
        </SafeAreaView>
    );
};

export default LoginScreen;