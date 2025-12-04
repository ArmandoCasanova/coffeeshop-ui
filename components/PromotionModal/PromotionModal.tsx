import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { MainButton } from "@/components/MainButton";

interface PromotionModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (code: string) => Promise<{ valid: boolean; message?: string }>;
}

export const PromotionModal: React.FC<PromotionModalProps> = ({
  visible,
  onClose,
  onApply,
}) => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleApply = async () => {
    if (!code.trim()) {
      setError("Por favor ingresa un código");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await onApply(code.trim());
      if (result.valid) {
        setCode("");
        onClose();
      } else {
        setError(result.message || "Código no válido");
      }
    } catch {
      setError("Error al validar el código");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setCode("");
    setError("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View className="flex-1 justify-center items-center bg-black/50 px-4">
        <View className="bg-white rounded-3xl p-5 w-full max-w-md">
          <View className="flex-row justify-between items-center mb-3">
            <Text 
              className="text-brown-800 font-poppinsBold flex-1 mr-2"
              style={{ fontSize: 18, flexWrap: 'wrap' }}
              numberOfLines={1}
            >
              Aplicar Promoción
            </Text>
            <TouchableOpacity onPress={handleClose}>
              <Text className="text-brown-800 font-poppinsBold text-2xl">×</Text>
            </TouchableOpacity>
          </View>

          <Text 
            className="text-brown-600 font-poppinsMedium mb-3"
            style={{ fontSize: 13, flexWrap: 'wrap' }}
          >
            Ingresa el código de tu promoción para aplicar el descuento
          </Text>

          <View className="mb-3">
            <TextInput
              className="bg-cream-100 rounded-xl px-4 py-3 font-poppinsMedium text-brown-800"
              placeholder="Código de promoción"
              placeholderTextColor="#9CA3AF"
              value={code}
              onChangeText={(text) => {
                setCode(text.toUpperCase());
                setError("");
              }}
              autoCapitalize="characters"
              editable={!loading}
            />
            {error ? (
              <Text 
                className="text-red-500 font-poppinsMedium mt-2"
                style={{ fontSize: 11, flexWrap: 'wrap' }}
              >
                {error}
              </Text>
            ) : null}
          </View>

          <View className="w-full">
            <MainButton
              mainText={loading ? "Validando..." : "Aplicar"}
              onPress={handleApply}
              disabled={loading || !code.trim()}
            />
          </View>

          {loading && (
            <View className="mt-3 items-center">
              <ActivityIndicator size="small" color="#8B4513" />
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};
