import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CustomizationGroupWithOptions } from './types';
import { AddOptionModal } from './AddOptionModal';
import { useGetAllIngredients } from '@/services/ingredientAdminService';

interface CustomizationSectionProps {
  selectedGroupsWithOptions: CustomizationGroupWithOptions[];
  onRemoveGroup: (groupId: string) => void;
  onAddOption: (groupId: string, optionData: {
    name: string;
    extra_cost: number;
    is_size_option: boolean;
    details: string;
    consumed_ingredient_id?: string;
    quantity_consumed?: number;
  }) => void;
  onShowGroupModal: () => void;
}

export const CustomizationSection: React.FC<CustomizationSectionProps> = ({
  selectedGroupsWithOptions,
  onRemoveGroup,
  onAddOption,
  onShowGroupModal,
}) => {
  const [showOptionModal, setShowOptionModal] = useState(false);
  const [currentGroupId, setCurrentGroupId] = useState<string>('');
  const { data: ingredientsData } = useGetAllIngredients();

  const handleAddOption = (groupId: string) => {
    setCurrentGroupId(groupId);
    setShowOptionModal(true);
  };

  const handleSubmitOption = (optionData: {
    name: string;
    extra_cost: number;
    is_size_option: boolean;
    details: string;
    consumed_ingredient_id?: string;
    quantity_consumed?: number;
  }) => {
    onAddOption(currentGroupId, optionData);
    setShowOptionModal(false);
    setCurrentGroupId('');
  };

  return (
    <View className="bg-white rounded-3xl p-6 shadow-sm mb-4">
      <View className="flex-row justify-between items-center mb-4">
        <View>
          <Text className="text-brown-800 font-poppinsBold text-xl">
            ⚙️ Personalización
          </Text>
          <Text className="text-brown-500 font-poppinsRegular text-xs mt-1">
            Grupos de opciones (tamaños, extras, etc.)
          </Text>
        </View>
        <TouchableOpacity
          onPress={onShowGroupModal}
          className="bg-brown-600 rounded-xl px-4 py-2"
          activeOpacity={0.7}
        >
          <Text className="text-white font-poppinsSemiBold text-sm">+ Grupo</Text>
        </TouchableOpacity>
      </View>

      {selectedGroupsWithOptions.length === 0 ? (
        <Text className="text-brown-500 font-poppinsRegular text-sm text-center py-4">
          No hay grupos seleccionados
        </Text>
      ) : (
        <View className="space-y-3">
          {selectedGroupsWithOptions.map((item) => (
            <View key={item.group.group_id} className="bg-cream-50 rounded-2xl p-4">
              <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1">
                  <Text className="text-brown-800 font-poppinsBold text-base">
                    {item.group.system_name}
                  </Text>
                  <Text className="text-brown-500 font-poppinsRegular text-xs">
                    Nombre visible: {item.group.display_name}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => onRemoveGroup(item.group.group_id)}
                  className="bg-red-100 rounded-xl p-2"
                  activeOpacity={0.7}
                >
                  <Ionicons name="trash" size={16} color="#DC2626" />
                </TouchableOpacity>
              </View>

              <View className="space-y-2">
                {item.options.map((option: any) => (
                  <View
                    key={option.option_id}
                    className="bg-white rounded-xl px-3 py-2 flex-row justify-between"
                  >
                    <View className="flex-1">
                      <Text className="text-brown-800 font-poppinsMedium text-sm">
                        {option.name}
                      </Text>
                      {option.details && (
                        <Text className="text-brown-500 font-poppinsRegular text-xs">
                          {option.details}
                        </Text>
                      )}
                    </View>
                    <Text className="text-brown-600 font-poppinsSemiBold text-sm">
                      +${option.extra_cost.toFixed(2)}
                    </Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                onPress={() => handleAddOption(item.group.group_id)}
                className="bg-brown-100 rounded-xl px-3 py-2 mt-2"
                activeOpacity={0.7}
              >
                <Text className="text-brown-800 font-poppinsMedium text-sm text-center">
                  + Agregar Opción
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      <AddOptionModal
        visible={showOptionModal}
        onClose={() => setShowOptionModal(false)}
        onSubmit={handleSubmitOption}
        ingredients={ingredientsData}
        isCreating={false}
      />
    </View>
  );
};
