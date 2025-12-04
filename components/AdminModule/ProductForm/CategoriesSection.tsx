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
      <Text 
        className="text-brown-800 font-poppinsBold mb-2"
        style={{ fontSize: 18, flexWrap: 'wrap' }}
      >
        🏷️ Categorías
      </Text>
      <Text 
        className="text-brown-500 font-poppinsRegular mb-4"
        style={{ fontSize: 11, flexWrap: 'wrap' }}
      >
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
                <View className="flex-1 mr-2 flex-shrink">
                  <Text
                    className={`font-poppinsSemiBold ${
                      isSelected ? 'text-white' : 'text-brown-800'
                    }`}
                    style={{ fontSize: 15, flexWrap: 'wrap' }}
                    numberOfLines={2}
                  >
                    {category.name}
                  </Text>
                  {category.description && (
                    <Text
                      className={`font-poppinsRegular mt-1 ${
                        isSelected ? 'text-brown-100' : 'text-brown-500'
                      }`}
                      style={{ fontSize: 11, flexWrap: 'wrap' }}
                      numberOfLines={2}
                    >
                      {category.description}
                    </Text>
                  )}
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
