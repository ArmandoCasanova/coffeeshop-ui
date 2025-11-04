import React from "react";
import { View, Text, Modal, TouchableOpacity } from "react-native";
import { Icon } from "@/constants/images";

type PendingOrderModalProps = {
  visible: boolean;
  onClose: () => void;
  onPayWithQR: () => void;
  onPayOnline: () => void;
  orderTotal: number;
  orderDate: string;
  itemCount: number;
};

const PendingOrderModal = ({
  visible,
  onClose,
  onPayWithQR,
  onPayOnline,
  orderTotal,
  orderDate,
  itemCount,
}: PendingOrderModalProps) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/50">
        <View className="bg-white rounded-3xl p-6 mx-6 w-11/12 max-w-md">
          {/* Header */}
          <View className="items-center mb-6">
            <View className="bg-yellow-100 rounded-full p-4 mb-4">
              <Icon.Info width={48} height={48} fill="#F59E0B" />
            </View>
            <Text className="text-brown-800 font-poppinsBold text-2xl text-center">
              Orden Pendiente
            </Text>
            <Text className="text-brown-600 font-poppinsMedium text-center mt-2">
              Tienes una orden sin completar
            </Text>
          </View>

          <View className="bg-cream-100 rounded-2xl p-4 mb-6">
            <View className="flex-row justify-between mb-2">
              <Text className="text-brown-600 font-poppinsMedium">
                Fecha:
              </Text>
              <Text className="text-brown-800 font-poppinsBold">
                {orderDate}
              </Text>
            </View>
            <View className="flex-row justify-between mb-2">
              <Text className="text-brown-600 font-poppinsMedium">
                Artículos:
              </Text>
              <Text className="text-brown-800 font-poppinsBold">
                {itemCount}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-brown-600 font-poppinsMedium">
                Total:
              </Text>
              <Text className="text-brown-800 font-poppinsBold text-lg">
                ${orderTotal.toFixed(2)}
              </Text>
            </View>
          </View>

          <Text className="text-brown-800 font-poppinsBold text-center mb-4">
            Selecciona el método de pago
          </Text>

          <TouchableOpacity
            onPress={onPayWithQR}
            className="bg-brown-600 rounded-2xl p-4 mb-3 flex-row items-center justify-center"
            activeOpacity={0.8}
          >
            <View className="mr-3">
              <Icon.QrExample width={24} height={24} fill="#FFFFFF" />
            </View>
            <Text className="text-white font-poppinsBold text-base">
              Pagar con QR (Efectivo)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onPayOnline}
            className="bg-green-600 rounded-2xl p-4 mb-4 flex-row items-center justify-center"
            activeOpacity={0.8}
          >
            <View className="mr-3">
              <Icon.OnlinePayment width={24} height={24} fill="#8B4513" />
            </View>
            <Text className="text-white font-poppinsBold text-base">
              Pagar en Línea (Tarjeta)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onClose}
            className="border-2 border-gray-400 rounded-2xl p-4"
            activeOpacity={0.8}
          >
            <Text className="text-gray-600 font-poppinsBold text-base text-center">
              Cancelar
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default PendingOrderModal;
