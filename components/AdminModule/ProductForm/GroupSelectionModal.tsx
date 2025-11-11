import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CustomizationGroupResponse } from '@/models/Admin';
import { CustomizationGroupWithOptions } from './types';

interface GroupSelectionModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectGroup: (group: CustomizationGroupResponse) => void;
  onCreateNew: () => void;
  groups?: CustomizationGroupResponse[];
  loadingGroups: boolean;
  selectedGroups: CustomizationGroupWithOptions[];
}

export const GroupSelectionModal: React.FC<GroupSelectionModalProps> = ({
  visible,
  onClose,
  onSelectGroup,
  onCreateNew,
  groups,
  loadingGroups,
  selectedGroups,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50 justify-end">
        <View className="bg-white rounded-t-3xl p-6" style={{ maxHeight: '80%' }}>
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-brown-800 font-poppinsBold text-xl">
              Seleccionar Grupo
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color="#5E483C" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={onCreateNew}
            className="bg-brown-600 rounded-2xl px-4 py-3 mb-4"
            activeOpacity={0.7}
          >
            <Text className="text-white font-poppinsSemiBold text-base text-center">
              + Crear Nuevo Grupo
            </Text>
          </TouchableOpacity>

          {loadingGroups ? (
            <ActivityIndicator size="small" color="#5E483C" />
          ) : (
            <ScrollView>
              {groups?.map((group: CustomizationGroupResponse) => {
                const alreadySelected = selectedGroups.some(
                  (item) => item.group.group_id === group.group_id
                );
                return (
                  <TouchableOpacity
                    key={group.group_id}
                    onPress={() => onSelectGroup(group)}
                    disabled={alreadySelected}
                    className={`rounded-2xl px-4 py-3 mb-2 ${
                      alreadySelected ? 'bg-gray-200' : 'bg-cream-100'
                    }`}
                    activeOpacity={0.7}
                  >
                    <Text className="text-brown-800 font-poppinsBold text-base">
                      {group.system_name}
                    </Text>
                    <Text className="text-brown-500 font-poppinsRegular text-xs">
                      Nombre visible: {group.display_name}
                      {alreadySelected && ' • Ya seleccionado'}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
};
