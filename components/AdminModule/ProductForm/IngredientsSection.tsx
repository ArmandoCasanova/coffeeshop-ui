import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { IngredientResponse } from '@/models/Admin';

interface IngredientItem {
  ingredientId: string;
  ingredientName: string;
  quantity: string;
  unit: string;
}

interface IngredientsSectionProps {
  ingredients?: { ingredients: IngredientResponse[] };
  loadingIngredients: boolean;
  selectedIngredients: IngredientItem[];
  onAddIngredient: () => void;
  onRemoveIngredient: (index: number) => void;
  onUpdateIngredient: (index: number, field: keyof IngredientItem, value: string) => void;
}

export const IngredientsSection: React.FC<IngredientsSectionProps> = ({
  ingredients,
  loadingIngredients,
  selectedIngredients,
  onAddIngredient,
  onRemoveIngredient,
  onUpdateIngredient,
}) => {
  const [searchTerms, setSearchTerms] = useState<{ [key: number]: string }>({});

  const getFilteredIngredients = (searchTerm: string) => {
    if (!searchTerm) return ingredients?.ingredients || [];
    return (
      ingredients?.ingredients.filter((ing: IngredientResponse) =>
        ing.name.toLowerCase().includes(searchTerm.toLowerCase())
      ) || []
    );
  };

  const handleSelectIngredient = (index: number, ingredientId: string) => {
    onUpdateIngredient(index, 'ingredientId', ingredientId);
    setSearchTerms((prev) => ({ ...prev, [index]: '' }));
  };

  return (
    <View className="bg-white rounded-3xl p-6 shadow-sm mb-6">
      <View className="flex-row justify-between items-center mb-4 flex-wrap">
        <View className="flex-1 mr-3 mb-2">
          <Text 
            className="text-brown-800 font-poppinsBold"
            style={{ fontSize: 18, flexWrap: 'wrap' }}
            numberOfLines={2}
          >
            🥛 Ingredientes
          </Text>
        </View>
        <TouchableOpacity
          onPress={onAddIngredient}
          className="bg-brown-600 rounded-xl px-4 py-2"
          activeOpacity={0.7}
        >
          <Text className="text-white font-poppinsSemiBold text-sm">+ Agregar</Text>
        </TouchableOpacity>
      </View>

      {loadingIngredients ? (
        <ActivityIndicator size="small" color="#5E483C" />
      ) : (
        <View className="space-y-3">
          {selectedIngredients.map((ingredient, index) => (
            <View key={index} className="bg-cream-50 rounded-2xl p-4">
              <View className="flex-row justify-between items-start mb-3">
                <Text className="text-brown-800 font-poppinsSemiBold text-sm">
                  Ingrediente #{index + 1}
                </Text>
                <TouchableOpacity
                  onPress={() => onRemoveIngredient(index)}
                  className="bg-red-100 rounded-xl p-1"
                  activeOpacity={0.7}
                >
                  <Ionicons name="trash" size={16} color="#DC2626" />
                </TouchableOpacity>
              </View>

              
              {!ingredient.ingredientId && (
                <>
                  <View className="mb-3">
                    <Text className="text-brown-700 font-poppinsMedium text-xs mb-2">
                      Buscar o Seleccionar Ingrediente
                    </Text>
                    <View className="bg-white rounded-xl px-3 py-2 flex-row items-center mb-2">
                      <Ionicons name="search" size={16} color="#A89584" />
                      <TextInput
                        value={searchTerms[index] || ''}
                        onChangeText={(value) =>
                          setSearchTerms((prev) => ({ ...prev, [index]: value }))
                        }
                        placeholder="Escribe para buscar..."
                        className="flex-1 ml-2 text-brown-800 font-poppinsMedium text-sm"
                        placeholderTextColor="#A89584"
                      />
                      {searchTerms[index] && (
                        <TouchableOpacity
                          onPress={() =>
                            setSearchTerms((prev) => ({ ...prev, [index]: '' }))
                          }
                        >
                          <Ionicons name="close-circle" size={18} color="#A89584" />
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>

                  {!searchTerms[index] && (
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      className="mb-3"
                    >
                      {ingredients?.ingredients.map((ing: IngredientResponse) => (
                        <TouchableOpacity
                          key={ing.ingredient_id}
                          onPress={() => handleSelectIngredient(index, ing.ingredient_id)}
                          className="bg-white rounded-xl px-4 py-3 mr-2 border border-brown-200"
                          activeOpacity={0.7}
                        >
                          <Text className="text-brown-800 font-poppinsMedium text-sm">
                            {ing.name}
                          </Text>
                          <Text className="text-brown-500 font-poppinsRegular text-xs">
                            {ing.unit_of_measure}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  )}

                  {searchTerms[index] && (
                    <ScrollView
                      className="max-h-40 bg-white rounded-xl mb-3"
                      nestedScrollEnabled
                    >
                      {getFilteredIngredients(searchTerms[index]).length > 0 ? (
                        getFilteredIngredients(searchTerms[index]).map(
                          (ing: IngredientResponse) => (
                            <TouchableOpacity
                              key={ing.ingredient_id}
                              onPress={() =>
                                handleSelectIngredient(index, ing.ingredient_id)
                              }
                              className="px-3 py-2 border-b border-cream-100"
                              activeOpacity={0.7}
                            >
                              <Text className="text-brown-800 font-poppinsMedium text-sm">
                                {ing.name}
                              </Text>
                              <Text className="text-brown-500 font-poppinsRegular text-xs">
                                {ing.unit_of_measure}
                              </Text>
                            </TouchableOpacity>
                          )
                        )
                      ) : (
                        <Text className="text-brown-500 font-poppinsRegular text-sm text-center py-4">
                          No se encontraron ingredientes
                        </Text>
                      )}
                    </ScrollView>
                  )}
                </>
              )}

              {ingredient.ingredientId && (
                <View className="space-y-2">
                  <View className="bg-brown-100 rounded-xl px-3 py-2">
                    <Text className="text-brown-800 font-poppinsSemiBold text-sm">
                      ✓ {ingredient.ingredientName}
                    </Text>
                  </View>

                  <View>
                    <Text className="text-brown-700 font-poppinsMedium text-xs mb-1">
                      Cantidad Requerida
                    </Text>
                    <TextInput
                      value={ingredient.quantity}
                      onChangeText={(value) => onUpdateIngredient(index, 'quantity', value)}
                      placeholder="0"
                      keyboardType="decimal-pad"
                      className="bg-white rounded-xl px-3 py-2 text-brown-800 font-poppinsMedium text-sm"
                      placeholderTextColor="#A89584"
                    />
                  </View>

                  <View className="bg-brown-50 rounded-xl px-3 py-2">
                    <Text className="text-brown-700 font-poppinsMedium text-xs">
                      Unidad: {ingredient.unit}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          ))}

          {selectedIngredients.length === 0 && (
            <Text className="text-brown-500 font-poppinsRegular text-sm text-center py-4">
              No hay ingredientes agregados
            </Text>
          )}
        </View>
      )}
    </View>
  );
};
