

import React, { useState } from "react";
import { View, Text, Image, Dimensions, TouchableOpacity } from "react-native";
import TextField from "../../components/TextField";
import { MainButton } from "../../components/MainButton";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const LoginScreen = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const router = useRouter();

	return (
		<SafeAreaView className="flex-1 bg-loginbg" style={{ borderRadius: 20, position: 'relative' }}>
			{/* Imagen de granos y fondo circular, usando valores exactos de Figma y sin recortar */}
			{(() => {
				const baseW = 414.13;
				const baseH = 896;
				const px = (val: number) => SCREEN_WIDTH * (val / baseW);
				const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
				// Imagen de granos: más pequeña, centrada, sin recortes, siempre visible
				const imgWidth = px(280);
				const imgHeight = px(280);
				const top = py(0); // Arranca desde arriba, pero sin invadir status bar
				// Hacer el +126 proporcional al ancho de pantalla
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

			{/* Contenido principal */}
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

						{/* Email */}
						<View style={{ marginBottom: py(12), marginLeft: px(32.9), width: px(349.3) }}>
							<TextField
								label=""
								value={email}
								onChangeText={setEmail}
								placeholder="Email"
								keyboardType="email-address"
							/>
						</View>
						{/* Contraseña */}
						<View style={{ marginBottom: py(8), marginLeft: px(32.9), width: px(349.3) }}>
							<TextField
								label=""
								value={password}
								onChangeText={setPassword}
								placeholder="Contraseña"
								secureTextEntry
							/>
						</View>

                        	{/* Forgot password? (solo texto, no touchable) */}
						<View style={{ alignItems: "flex-end", marginBottom: py(18), marginRight: px(32.9), width: px(349.3) }}>
							<Text className="font-poppinsMedium" style={{
								fontSize: px(12.57),
								lineHeight: px(19),
								color: '#9C6C44',
							}}>Forgot password?</Text>
						</View>

						

						{/* Botón principal */}
						<View style={{ marginBottom: py(60), marginLeft: px(33), width: px(349.3) }}>
							<MainButton mainText="Ingresar" onPress={() => {}} />
						</View>
					</View>
				);
			})()}

			{/* Grupos inferiores fijos */}
			{(() => {
				const baseW = 414.13;
				const baseH = 896;
				const px = (val: number) => SCREEN_WIDTH * (val / baseW);
				const py = (val: number) => SCREEN_HEIGHT * (val / baseH);
				return (
					<View style={{ position: 'absolute', left: 0, bottom: py(40), width: px(414.13), alignItems: 'center', zIndex: 3 }}>
						{/* Group 48095505: Separador Ó */}
						<View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: px(328.02), height: py(25) }}>
							<View style={{ width: px(116.11), height: 0, borderTopWidth: 2, borderColor: "#0006" }} />
							<Text className="font-poppinsRegular mx-2" style={{
								fontSize: px(16.45),
								lineHeight: px(25),
								color: 'rgba(0,0,0,0.49)'
							}}>Ó</Text>
							<View style={{ width: px(131.59), height: 0, borderTopWidth: 2, borderColor: "#0006" }} />
						</View>
						{/* Group 48095506: ¿No tienes una cuenta? Regístrate */}
						<View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '100%', height: py(22), marginTop: py(8) }}>
	<View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
		<Text className="font-poppinsMedium" style={{
			fontSize: px(14.51),
			lineHeight: px(22),
			color: 'rgba(60,60,67,0.72)',
		}}>¿No tienes una cuenta? </Text>
		{/* TouchableOpacity SOLO en "Regístrate" */}
		<TouchableOpacity onPress={() => router.replace('/(auth)/register')}>
			<Text className="font-poppinsMedium" style={{
				fontSize: px(14.51),
				lineHeight: px(22),
				color: '#9C6C44'
			}}>Regístrate</Text>
		</TouchableOpacity>
	</View>
						</View>
					</View>
				);
			})()}
		</SafeAreaView>
	);
};

export default LoginScreen;
