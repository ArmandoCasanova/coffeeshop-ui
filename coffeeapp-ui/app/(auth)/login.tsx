import React, { useEffect, useRef } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Animated } from "react-native";
import { useForm } from "react-hook-form";
import { InputField } from "../../components/InputField";
import { MainButton } from "../../components/MainButton";
import { useRouter } from "expo-router";

const LoginScreen = () => {
	const router = useRouter();
	const { control, handleSubmit } = useForm({
		defaultValues: {
			email: "",
			password: ""
		}
	});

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
	}, []);

	const onSubmit = (data: any) => {
		console.log("Login data:", data);
		router.replace('/(mainpages)/home');
	};

	return (
		<View className="flex-1 bg-loginbg">
			<KeyboardAvoidingView
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				className="flex-1"
			>
				<Animated.ScrollView
					className="flex-1 p-6"
					contentContainerStyle={{ 
						flexGrow: 1,
						paddingBottom: 20
					}}
					keyboardShouldPersistTaps="handled"
					showsVerticalScrollIndicator={false}
					style={{
						opacity: fadeAnim,
						transform: [{ translateY }]
					}}
				>
					<View className="relative items-center mt-6 h-60">
						<Image
							source={require("../../assets/images/granos.png")}
							className="w-full h-full"
							style={{ marginLeft: 163 }}
							resizeMode="contain"
						/>
					</View>

					<View className="flex-1 mt-2">
						<Text className="font-poppinsBold text-2xl text-black mb-2">
							Coffee Shop
						</Text>
						<Text className="font-poppinsRegular text-black mb-6 text-sm">
							Lorem ipsum is simply dummy text of the printing and typesetting industry.
						</Text>

						<View>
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
							
							<View className="mb-3">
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
								<TouchableOpacity onPress={() => router.push('/(auth)/request-password-reset')}>
									<Text className="font-poppinsMedium text-brown-300 text-sm">
										Forgot password?
									</Text>
								</TouchableOpacity>
							</View>

							<View className="mb-4">
								<MainButton mainText="Ingresar" onPress={handleSubmit(onSubmit)} />
							</View>
						</View>
					</View>

					<View className="mt-auto pt-4">
						<View className="flex-row items-center justify-center mb-3 w-full">
							<View className="flex-1 h-0.5 bg-black-40" />
							<Text className="font-poppinsRegular mx-2 text-black-49 text-sm">
								Ó
							</Text>
							<View className="flex-1 h-0.5 bg-black-40" />
						</View>

						<View className="flex-row justify-center items-center">
							<Text className="font-poppinsMedium text-black-72 text-sm">
								¿No tienes una cuenta? 
							</Text>
							<TouchableOpacity onPress={() => router.replace('/(auth)/register')}>
								<Text className="font-poppinsMedium text-brown-300 text-sm">
									Regístrate
								</Text>
							</TouchableOpacity>
						</View>
					</View>
				</Animated.ScrollView>
			</KeyboardAvoidingView>
		</View>
	);
};

export default LoginScreen;