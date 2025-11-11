import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CategoryResponse } from '@/models/Admin';

interface CategoriesSectionProps {
  categories?: { categories: CategoryResponse[] };
  loadingCategories: boolean;
  selectedCategoryIds: string[];
  toggleCategory: (categoryId: string) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  categories,
  loadingCategories,
  selectedCategoryIds,
  toggleCategory,
}) => {
  return (
    <View className="bg-white rounded-3xl p-6 shadow-sm mb-4">
      <Text className="text-brown-800 font-poppinsBold text-xl mb-2">
        🏷️ Categorías
      </Text>
      <Text className="text-brown-500 font-poppinsRegular text-xs mb-4">
        Selecciona al menos una categoría
      </Text>

      {loadingCategories ? (
        <ActivityIndicator size="small" color="#5E483C" />
      ) : (
        <View className="space-y-2">
          {categories?.categories.map((category: CategoryResponse) => {
            const isSelected = selectedCategoryIds.includes(category.category_id);
            return (
              <TouchableOpacity
                key={category.category_id}
                onPress={() => toggleCategory(category.category_id)}
                className={`rounded-2xl px-4 py-3 border-2 flex-row items-center ${
                  isSelected
                    ? 'bg-brown-600 border-brown-600'
                    : 'bg-cream-100 border-transparent'
                }`}
                activeOpacity={0.7}
              >
                <View className="flex-1">
                  <Text
                    className={`font-poppinsSemiBold text-base ${
                      isSelected ? 'text-white' : 'text-brown-800'
                    }`}
                  >
                    {category.name}
                  </Text>
                  <Text
                    className={`font-poppinsRegular text-xs mt-1 ${
                      isSelected ? 'text-brown-100' : 'text-brown-500'
                    }`}
                  >
                    {category.description}
                  </Text>
                </View>
                {isSelected && (
                  <Ionicons name="checkmark-circle" size={24} color="white" />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
};
