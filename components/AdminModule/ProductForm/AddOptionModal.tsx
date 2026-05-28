import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MainButton } from '@/components/MainButton';
import { IngredientResponse } from '@/models/Admin';

interface AddOptionModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (optionData: {
    name: string;
    extra_cost: number;
    is_size_option: boolean;
    details: string;
    consumed_ingredient_id?: string;
    quantity_consumed?: number;
  }) => void;
  ingredients?: { ingredients: IngredientResponse[] };
  isCreating: boolean;
}

export const AddOptionModal: React.FC<AddOptionModalProps> = ({
  visible,
  onClose,
  onSubmit,
  ingredients,
  isCreating,
}) => {
  const [optionName, setOptionName] = useState('');
  const [extraCost, setExtraCost] = useState('');
  const [isSizeOption, setIsSizeOption] = useState(false);
  const [details, setDetails] = useState('');
  const [consumesIngredient, setConsumesIngredient] = useState(false);
  const [selectedIngredientId, setSelectedIngredientId] = useState('');
  const [quantityConsumed, setQuantityConsumed] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const resetForm = () => {
    setOptionName('');
    setExtraCost('0');
    setIsSizeOption(false);
    setDetails('');
    setConsumesIngredient(false);
    setSelectedIngredientId('');
    setQuantityConsumed('');
    setSearchTerm('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = () => {
    if (!optionName.trim()) {
      Alert.alert('Error', 'El nombre de la opción es obligatorio');
      return;
    }

    const cost = parseFloat(extraCost || '0');
    if (isNaN(cost)) {
      Alert.alert('Error', 'El costo debe ser un número válido');
      return;
    }

    if (consumesIngredient && !selectedIngredientId) {
      Alert.alert('Error', 'Debes seleccionar un ingrediente');
      return;
    }

    if (consumesIngredient && selectedIngredientId) {
      const quantity = parseFloat(quantityConsumed);
      if (isNaN(quantity) || quantity <= 0) {
        Alert.alert('Error', 'La cantidad consumida debe ser mayor a 0');
        return;
      }
    }

    const optionData: any = {
      name: optionName.trim(),
      extra_cost: cost,
      is_size_option: isSizeOption,
      details: details.trim(),
    };

    if (consumesIngredient && selectedIngredientId) {
      optionData.consumed_ingredient_id = selectedIngredientId;
      optionData.quantity_consumed = parseFloat(quantityConsumed);
    }

    onSubmit(optionData);
    resetForm();
  };

  const filteredIngredients = ingredients?.ingredients.filter((ing) =>
    ing.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedIngredient = ingredients?.ingredients.find(
    (ing) => ing.ingredient_id === selectedIngredientId
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View className="flex-1 bg-black/50 justify-end">
        <View className="bg-white rounded-t-3xl p-6" style={{ maxHeight: '90%' }}>
          <View className="flex-row justify-between items-center mb-4 flex-wrap">
            <Text 
              className="text-brown-800 font-poppinsBold flex-1 mr-3"
              style={{ fontSize: 18, flexWrap: 'wrap' }}
              numberOfLines={2}
            >
              Nueva Opción de Personalización
            </Text>
            <TouchableOpacity onPress={handleClose}>
              <Ionicons name="close" size={28} color="#5E483C" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View className="mb-4">
              <Text 
                className="text-brown-800 font-poppinsSemiBold mb-2"
                style={{ fontSize: 13, flexWrap: 'wrap' }}
              >
                Nombre de la Opción *
              </Text>
              <TextInput
                value={optionName}
                onChangeText={setOptionName}
                placeholder="Ej: Pequeño, Grande, Extra Caramelo..."
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
                autoFocus
              />
            </View>

            <View className="mb-4">
              <Text 
                className="text-brown-800 font-poppinsSemiBold mb-2"
                style={{ fontSize: 13, flexWrap: 'wrap' }}
              >
                Costo Extra ($)
              </Text>
              <TextInput
                value={extraCost}
                onChangeText={setExtraCost}
                placeholder="0.00"
                keyboardType="decimal-pad"
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
              />
            </View>

            <View className="flex-row items-center justify-between mb-4 bg-cream-50 rounded-2xl px-4 py-3 flex-wrap">
              <View className="flex-1 mr-3 flex-shrink">
                <Text 
                  className="text-brown-800 font-poppinsSemiBold"
                  style={{ fontSize: 13, flexWrap: 'wrap' }}
                  numberOfLines={2}
                >
                  ¿Es opción de tamaño?
                </Text>
                <Text 
                  className="text-brown-500 font-poppinsRegular mt-1"
                  style={{ fontSize: 11, flexWrap: 'wrap' }}
                  numberOfLines={2}
                >
                  Activa si esta opción representa un tamaño del producto
                </Text>
              </View>
              <Switch
                value={isSizeOption}
                onValueChange={setIsSizeOption}
                trackColor={{ false: '#D4C4B0', true: '#8B7355' }}
                thumbColor={isSizeOption ? '#5E483C' : '#f4f3f4'}
              />
            </View>

            <View className="mb-4">
              <Text 
                className="text-brown-800 font-poppinsSemiBold mb-2"
                style={{ fontSize: 13, flexWrap: 'wrap' }}
              >
                Detalles adicionales
              </Text>
              <Text 
                className="text-brown-500 font-poppinsRegular mb-2"
                style={{ fontSize: 11, flexWrap: 'wrap' }}
                numberOfLines={2}
              >
                Información extra como "160ml", "Con crema batida", etc.
              </Text>
              <TextInput
                value={details}
                onChangeText={setDetails}
                placeholder="Ej: 160ml, Con crema, Sin azúcar..."
                multiline
                numberOfLines={2}
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
                style={{ minHeight: 60, textAlignVertical: 'top' }}
              />
            </View>

            <View className="flex-row items-center justify-between mb-4 bg-cream-50 rounded-2xl px-4 py-3 flex-wrap">
              <View className="flex-1 mr-3 flex-shrink">
                <Text 
                  className="text-brown-800 font-poppinsSemiBold"
                  style={{ fontSize: 13, flexWrap: 'wrap' }}
                  numberOfLines={2}
                >
                  ¿Consume ingrediente adicional?
                </Text>
                <Text 
                  className="text-brown-500 font-poppinsRegular mt-1"
                  style={{ fontSize: 11, flexWrap: 'wrap' }}
                  numberOfLines={2}
                >
                  Activa si esta opción consume un ingrediente específico
                </Text>
              </View>
              <Switch
                value={consumesIngredient}
                onValueChange={setConsumesIngredient}
                trackColor={{ false: '#D4C4B0', true: '#8B7355' }}
                thumbColor={consumesIngredient ? '#5E483C' : '#f4f3f4'}
              />
            </View>

            {consumesIngredient && (
              <View className="bg-brown-50 rounded-2xl p-4 mb-4">
                <Text className="text-brown-800 font-poppinsSemiBold text-base mb-3">
                  Ingrediente Consumido
                </Text>

                {!selectedIngredientId && (
                  <>

                    <View className="mb-3">
                      <View className="bg-white rounded-xl px-3 py-2 flex-row items-center">
                        <Ionicons name="search" size={16} color="#A89584" />
                        <TextInput
                          value={searchTerm}
                          onChangeText={setSearchTerm}
                          placeholder="Buscar ingrediente..."
                          className="flex-1 ml-2 text-brown-800 font-poppinsMedium text-sm"
                          placeholderTextColor="#A89584"
                        />
                        {searchTerm && (
                          <TouchableOpacity onPress={() => setSearchTerm('')}>
                            <Ionicons name="close-circle" size={18} color="#A89584" />
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>

                    <ScrollView
                      className="max-h-40 bg-white rounded-xl"
                      nestedScrollEnabled
                    >
                      {filteredIngredients && filteredIngredients.length > 0 ? (
                        filteredIngredients.map((ing) => (
                          <TouchableOpacity
                            key={ing.ingredient_id}
                            onPress={() => {
                              setSelectedIngredientId(ing.ingredient_id);
                              setSearchTerm('');
                            }}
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
                        ))
                      ) : (
                        <Text className="text-brown-500 font-poppinsRegular text-sm text-center py-4">
                          {searchTerm
                            ? 'No se encontraron ingredientes'
                            : 'Escribe para buscar'}
                        </Text>
                      )}
                    </ScrollView>
                  </>
                )}

                {selectedIngredientId && selectedIngredient && (
                  <View className="space-y-3">
                    <View className="bg-white rounded-xl px-3 py-2 flex-row justify-between items-center">
                      <View className="flex-1">
                        <Text className="text-brown-800 font-poppinsSemiBold text-sm">
                          ✓ {selectedIngredient.name}
                        </Text>
                        <Text className="text-brown-500 font-poppinsRegular text-xs">
                          {selectedIngredient.unit_of_measure}
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => setSelectedIngredientId('')}
                        className="bg-brown-100 rounded-lg px-2 py-1"
                        activeOpacity={0.7}
                      >
                        <Text className="text-brown-800 font-poppinsMedium text-xs">
                          Cambiar
                        </Text>
                      </TouchableOpacity>
                    </View>

                    <View>
                      <Text className="text-brown-700 font-poppinsMedium text-xs mb-1">
                        Cantidad Consumida *
                      </Text>
                      <TextInput
                        value={quantityConsumed}
                        onChangeText={setQuantityConsumed}
                        placeholder="0"
                        keyboardType="decimal-pad"
                        className="bg-white rounded-xl px-3 py-2 text-brown-800 font-poppinsMedium text-sm"
                        placeholderTextColor="#A89584"
                      />
                      <Text className="text-brown-500 font-poppinsRegular text-xs mt-1">
                        Unidad: {selectedIngredient.unit_of_measure}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            )}
          </ScrollView>

          <MainButton
            mainText={isCreating ? 'Creando...' : 'Agregar Opción'}
            onPress={handleSubmit}
            disabled={isCreating}
          />
        </View>
      </View>
    </Modal>
  );
};
