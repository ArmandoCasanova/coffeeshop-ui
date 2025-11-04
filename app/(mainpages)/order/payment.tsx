// app/index.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { CardField, useStripe } from '@stripe/stripe-react-native';
import { usePaymentIntent } from '@/hooks/payments/usePaymentIntent';

export default function PaymentScreen() {
  const { confirmPayment } = useStripe();
  const { mutateAsync, isPending } = usePaymentIntent();
  const [cardDetails, setCardDetails] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayPress = async () => {
    try {
      if (!cardDetails?.complete) {
        Alert.alert('Error', 'Por favor completa los datos de la tarjeta.');
        return;
      }

      setIsProcessing(true);

      // 🔹 1. Crear PaymentIntent desde el backend
      const { client_secret } = await mutateAsync({
        amount: 1000, // $10.00 MXN
        currency: 'mxn',
      });

      // 🔹 2. Confirmar el pago con Stripe
      const { paymentIntent, error } = await confirmPayment(client_secret, {
        paymentMethodType: 'Card',
      });

      if (error) {
        Alert.alert('Error al pagar', error.message);
      } else if (paymentIntent) {
        Alert.alert('Éxito 🎉', 'Pago completado con éxito');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Hubo un problema al procesar el pago.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <View className="flex-1 justify-center px-6 bg-gray-50">
      <View className="bg-white p-6 rounded-2xl shadow-md">
        <Text className="text-2xl font-bold text-gray-900 text-center mb-2">
          Pago de prueba 💳
        </Text>
        <Text className="text-center text-gray-500 mb-6">
          Ingresa los datos de tu tarjeta para simular un pago.
        </Text>

        <CardField
          postalCodeEnabled={false}
          placeholders={{ number: '4242 4242 4242 4242' }}
          cardStyle={{
            backgroundColor: '#e5e7eb',
            textColor: '#e5e7eb',
            borderRadius: 8,
            borderWidth: 1,
            borderColor: '#e5e7eb', 
          }}
          style={{
            width: '100%',
            height: 50,
            marginVertical: 20,
          }}
          onCardChange={setCardDetails}
        />

        <TouchableOpacity
          onPress={handlePayPress}
          disabled={isProcessing || isPending}
          className={`${
            isProcessing || isPending
              ? 'bg-gray-300'
              : 'bg-blue-600 active:bg-blue-700'
          } py-3 rounded-xl mt-2`}
        >
          {isProcessing || isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white text-center text-lg font-semibold">
              Pagar $10.00 MXN
            </Text>
          )}
        </TouchableOpacity>

        <Text className="text-xs text-center text-gray-400 mt-4">
          Usa la tarjeta de prueba 4242 4242 4242 4242
        </Text>
      </View>
    </View>
  );
}
