import React from 'react';
import { View, Text, ActivityIndicator, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQueryClient } from '@tanstack/react-query';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { MainButton } from '@/components/MainButton';
import { ORDER_SERVICE } from '@/services/orderService';

export default function PaymentScreen() {
    const { orderId } = useLocalSearchParams<{ orderId: string }>();
    const queryClient = useQueryClient();
    const [isProcessing, setIsProcessing] = React.useState(false);

    const handlePayment = async () => {
        if (!orderId || isProcessing) return;

        setIsProcessing(true);
        try {
            await ORDER_SERVICE.confirmPayment(orderId);
            queryClient.invalidateQueries({ queryKey: ['my-orders'] });

            Alert.alert(
                '¡Pago Exitoso!',
                'Tu pago ha sido procesado correctamente. Tu orden está lista y el inventario ha sido actualizado.',
                [
                    {
                        text: 'OK',
                        onPress: () => router.replace("/(mainpages)/home"),
                    },
                ]
            );
        } catch (error: any) {
            console.error('Error processing payment:', error);
            
            const errorMessage = error?.response?.data?.detail?.message 
                || error?.response?.data?.message
                || 'No se pudo procesar tu pago. Por favor, intenta de nuevo.';
            
            Alert.alert(
                'Error en el Pago',
                errorMessage,
                [{ text: 'OK' }]
            );
        } finally {
            setIsProcessing(false);
        }
    };

    if (!orderId) {
        return (
            <SafeAreaView className="flex-1 bg-cream-100">
                <View className="pt-4">
                    <MainPagesHeader title="Pago" />
                </View>
                <View className="flex-1 justify-center items-center px-8">
                    <Text className="text-brown-800 font-poppinsBold text-xl text-center">
                        Error: No se encontró la orden
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-cream-100">
            <View className="pt-4">
                <MainPagesHeader title="Pago en Línea" />
            </View>

            <View className="flex-1 justify-center items-center px-8">
                <View className="bg-white rounded-3xl p-8 w-full shadow-lg">
                    <View className="items-center mb-6">
                        <View className="w-20 h-20 bg-brown-100 rounded-full items-center justify-center mb-4">
                            <Text className="text-4xl">💳</Text>
                        </View>
                        <Text className="text-brown-800 font-poppinsBold text-2xl text-center mb-2">
                            Pasarela de Pagos
                        </Text>
                        <Text className="text-brown-600 font-poppinsMedium text-center mb-4">
                            Orden ID: {orderId.substring(0, 8)}...
                        </Text>
                    </View>

                    <View className="bg-cream-50 rounded-2xl p-6 mb-6">
                        <Text className="text-brown-800 font-poppinsSemiBold text-center mb-4">
                            Integración con pasarela de pagos
                        </Text>
                        <Text className="text-brown-600 font-poppinsRegular text-center text-sm mb-4">
                            En producción, aquí se integraría con servicios como Stripe, PayPal, Mercado Pago, etc.
                        </Text>
                        <Text className="text-brown-500 font-poppinsRegular text-center text-xs italic">
                            Presiona el botón para simular un pago exitoso
                        </Text>
                    </View>

                    <MainButton
                        mainText={isProcessing ? "Procesando..." : "Pagar"}
                        onPress={handlePayment}
                        disabled={isProcessing}
                    />

                    {isProcessing && (
                        <View className="items-center mt-4">
                            <ActivityIndicator size="small" color="#8B4513" />
                            <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
                                Procesando pago...
                            </Text>
                        </View>
                    )}
                </View>
            </View>
        </SafeAreaView>
    );
}
