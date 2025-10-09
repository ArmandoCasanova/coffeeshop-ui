import React from "react";
import { View, Text, Image, TouchableOpacity, useWindowDimensions, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { useForm } from "react-hook-form";
import { InputField } from "../../components/InputField";
import { MainButton } from "../../components/MainButton";
import { useRouter } from "expo-router";

const LoginScreen = () => {
	const router = useRouter();
	const { width, height } = useWindowDimensions();
	const { control, handleSubmit } = useForm({
		defaultValues: {
			email: "",
			password: ""
		}
	});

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
				<ScrollView
					className="flex-1"
					contentContainerStyle={{ 
						flexGrow: 1,
						paddingBottom: 10
					}}
					keyboardShouldPersistTaps="handled"
					showsVerticalScrollIndicator={false}
				>
					<View 
						className="relative"
						style={{ 
							height: height * 0.28,
							paddingLeft: width * 0.32,
							paddingRight: width * 0.1
						}}
					>
						<Image
							source={require("../../assets/images/granos.png")}
							style={{ 
								width: width * 0.68, 
								height: height * 0.31 
							}}
							resizeMode="contain"
						/>
					</View>

					<View className="px-8 flex-1">
						<Text className="font-poppinsBold text-2xl text-black mb-1">
							Coffee Shop
						</Text>
						<Text 
							className="font-poppinsRegular text-black mb-5"
							style={{ fontSize: width * 0.032, maxWidth: width * 0.71 }}
						>
							Lorem ipsum is simply dummy text of the printing and typesetting industry.
						</Text>

						<View style={{ width: width * 0.84 }}>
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
								<TouchableOpacity onPress={() => router.push('/(auth)/request-password-reset')}>
									<Text 
										className="font-poppinsMedium text-brown-300"
										style={{ fontSize: width * 0.032 }}
									>
										Forgot password?
									</Text>
								</TouchableOpacity>
							</View>

							<View className="mb-16">
								<MainButton mainText="Ingresar" onPress={handleSubmit(onSubmit)} />
							</View>
						</View>
					</View>

					<View style={{ flex: 1 }} />
					
					<View className="px-8 pb-8">
						<View className="items-center">
							<View className="flex-row items-center justify-center mb-2" style={{ width: width * 0.79 }}>
								<View className="flex-1 h-0.5 bg-black-40" />
								<Text className="font-poppinsRegular mx-2 text-black-49" style={{ fontSize: width * 0.04 }}>
									Ó
								</Text>
								<View className="flex-1 h-0.5 bg-black-40" />
							</View>

							<View className="flex-row justify-center items-center">
								<Text 
									className="font-poppinsMedium text-black-72"
									style={{ fontSize: width * 0.035 }}
								>
									¿No tienes una cuenta? 
								</Text>
								<TouchableOpacity onPress={() => router.replace('/(auth)/register')}>
									<Text 
										className="font-poppinsMedium text-brown-300"
										style={{ fontSize: width * 0.035 }}
									>
										Regístrate
									</Text>
								</TouchableOpacity>
							</View>
						</View>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</View>
	);
};

export default LoginScreen;