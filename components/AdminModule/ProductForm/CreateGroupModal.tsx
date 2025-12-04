import React from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MainButton } from '@/components/MainButton';

interface CreateGroupModalProps {
  visible: boolean;
  onClose: () => void;
  systemName: string;
  setSystemName: (value: string) => void;
  displayName: string;
  setDisplayName: (value: string) => void;
  onSubmit: () => void;
  isCreating: boolean;
}

export const CreateGroupModal: React.FC<CreateGroupModalProps> = ({
  visible,
  onClose,
  systemName,
  setSystemName,
  displayName,
  setDisplayName,
  onSubmit,
  isCreating,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50 justify-end">
        <View className="bg-white rounded-t-3xl p-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text 
              className="text-brown-800 font-poppinsBold flex-1 mr-3"
              style={{ fontSize: 18, flexWrap: 'wrap' }}
              numberOfLines={2}
            >
              Nuevo Grupo
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color="#5E483C" />
            </TouchableOpacity>
          </View>

          <View className="mb-4">
            <Text 
              className="text-brown-800 font-poppinsSemiBold mb-2"
              style={{ fontSize: 13, flexWrap: 'wrap' }}
            >
              Nombre del Sistema (Identificador) *
            </Text>
            <Text 
              className="text-brown-500 font-poppinsRegular mb-2"
              style={{ fontSize: 11, flexWrap: 'wrap' }}
            >
              Identifica el grupo específicamente. Ej: tamaño_frappé, tamaño_galletas
            </Text>
            <TextInput
              value={systemName}
              onChangeText={setSystemName}
              placeholder="Ej: tamaño_frappé, tipo_leche, extras_café"
              className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
              placeholderTextColor="#A89584"
            />
          </View>

          <View className="mb-4">
            <Text 
              className="text-brown-800 font-poppinsSemiBold mb-2"
              style={{ fontSize: 13, flexWrap: 'wrap' }}
            >
              Nombre para Mostrar (Usuario) *
            </Text>
            <Text 
              className="text-brown-500 font-poppinsRegular mb-2"
              style={{ fontSize: 11, flexWrap: 'wrap' }}
            >
              Lo que verán los clientes al hacer su pedido. Ej: Tamaño
            </Text>
            <TextInput
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="Ej: Tamaño, Tipo de Leche, Extras"
              className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
              placeholderTextColor="#A89584"
            />
          </View>

          <MainButton
            mainText={isCreating ? 'Creando...' : 'Crear Grupo'}
            onPress={onSubmit}
            disabled={isCreating}
          />
        </View>
      </View>
    </Modal>
  );
};
