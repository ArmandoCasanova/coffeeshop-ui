import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { MainButton } from '@/components/MainButton';
import { IngredientAdminService } from '@/services/ingredientAdminService';
import { IngredientCreateRequest } from '@/models/Admin';
import { useSnackbar } from '@/hooks/useSnackbar';

export default function IngredientFormScreen() {
  const params = useLocalSearchParams();
  const ingredientId = params.id as string | undefined;
  const isEditMode = !!ingredientId;
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const [name, setName] = useState('');
  const [unitOfMeasure, setUnitOfMeasure] = useState('');
  const [stockCurrentLevel, setStockCurrentLevel] = useState('');
  const [stockOptimalLevel, setStockOptimalLevel] = useState('');

  const { data: ingredient, isPending: isPendingIngredient, isError: isErrorIngredient } = useQuery({
    queryKey: ['ingredient', ingredientId],
    queryFn: () => IngredientAdminService.getIngredient(ingredientId!),
    enabled: isEditMode,
  });

  useEffect(() => {
    if (ingredient) {
      setName(ingredient.name);
      setUnitOfMeasure(ingredient.unit_of_measure);
      setStockCurrentLevel(ingredient.stock_current_level.toString());
      setStockOptimalLevel(ingredient.stock_optimal_level.toString());
    }
  }, [ingredient]);

  const createMutation = useMutation({
    mutationFn: (data: IngredientCreateRequest) =>
      IngredientAdminService.createIngredient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-ingredients'] });
      showSnackbar({
        message: 'Ingrediente creado correctamente',
        type: 'success',
      });
      router.back();
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al crear el ingrediente',
        type: 'error',
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: IngredientCreateRequest) =>
      IngredientAdminService.updateIngredient(ingredientId!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-ingredients'] });
      queryClient.invalidateQueries({ queryKey: ['ingredient', ingredientId] });
      showSnackbar({
        message: 'Ingrediente actualizado correctamente',
        type: 'success',
      });
      router.back();
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al actualizar el ingrediente',
        type: 'error',
      });
    },
  });

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio');
      return;
    }

    if (!unitOfMeasure.trim()) {
      Alert.alert('Error', 'La unidad de medida es obligatoria');
      return;
    }

    const currentLevel = parseInt(stockCurrentLevel);
    const optimalLevel = parseInt(stockOptimalLevel);

    if (isNaN(currentLevel) || currentLevel < 0) {
      Alert.alert('Error', 'El stock actual debe ser un número válido mayor o igual a 0');
      return;
    }

    if (isNaN(optimalLevel) || optimalLevel <= 0) {
      Alert.alert('Error', 'El stock óptimo debe ser un número válido mayor a 0');
      return;
    }

    const ingredientData: IngredientCreateRequest = {
      name: name.trim(),
      unit_of_measure: unitOfMeasure.trim(),
      stock_current_level: currentLevel,
      stock_optimal_level: optimalLevel,
    };

    if (isEditMode) {
      updateMutation.mutate(ingredientData);
    } else {
      createMutation.mutate(ingredientData);
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  if (isEditMode && isPendingIngredient) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Editar Ingrediente"
            backRoute="/(admin)/ingredients"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando ingrediente...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isEditMode && isErrorIngredient) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Editar Ingrediente"
            backRoute="/(admin)/ingredients"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-brown-600 font-poppinsMedium text-base">
            Error al cargar ingrediente
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-cream-100">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className="pt-4">
          <MainPagesHeader
            title={isEditMode ? 'Editar Ingrediente' : 'Nuevo Ingrediente'}
            backRoute="/(admin)/ingredients"
            backReplace={true}
          />
        </View>

        <ScrollView
          className="flex-1 px-6 mt-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          <View className="bg-white rounded-3xl p-6 shadow-sm mb-6">
            <Text className="text-brown-800 font-poppinsBold text-xl mb-6">
              Información del Ingrediente
            </Text>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Nombre *
              </Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Ej: Leche entera"
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
              />
            </View>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Unidad de Medida *
              </Text>
              <TextInput
                value={unitOfMeasure}
                onChangeText={setUnitOfMeasure}
                placeholder="Ej: litros, gramos, unidades"
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
              />
            </View>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Stock Actual *
              </Text>
              <TextInput
                value={stockCurrentLevel}
                onChangeText={setStockCurrentLevel}
                placeholder="0"
                keyboardType="numeric"
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
              />
            </View>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Stock Óptimo *
              </Text>
              <TextInput
                value={stockOptimalLevel}
                onChangeText={setStockOptimalLevel}
                placeholder="0"
                keyboardType="numeric"
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
              />
              <Text className="text-brown-500 font-poppinsRegular text-xs mt-1">
                Nivel recomendado para mantener en inventario
              </Text>
            </View>

            <View className="bg-brown-50 rounded-2xl p-4 mt-2">
              <Text className="text-brown-600 font-poppinsMedium text-xs">
                💡 Los campos marcados con * son obligatorios
              </Text>
            </View>
          </View>

          <MainButton
            mainText={
              isSubmitting
                ? isEditMode
                  ? 'Actualizando...'
                  : 'Creando...'
                : isEditMode
                ? 'Actualizar Ingrediente'
                : 'Crear Ingrediente'
            }
            onPress={handleSubmit}
            disabled={isSubmitting}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

