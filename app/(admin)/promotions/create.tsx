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
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { MainButton } from '@/components/MainButton';
import { PromotionAdminService } from '@/services/promotionAdminService';
import { PromotionCreateRequest, DiscountType } from '@/models/Admin';
import { useSnackbar } from '@/hooks/useSnackbar';
import { Ionicons } from '@expo/vector-icons';

export default function PromotionFormScreen() {
  const params = useLocalSearchParams();
  const promotionId = params.id as string | undefined;
  const isEditMode = !!promotionId;
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<DiscountType>(
    DiscountType.PERCENTAGE
  );
  const [discountValue, setDiscountValue] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  // Cargar datos si es modo edición
  const { data: promotion, isPending: isPendingPromotion, isError: isErrorPromotion } = useQuery({
    queryKey: ['promotion-admin', promotionId],
    queryFn: () => PromotionAdminService.getPromotion(promotionId!),
    enabled: isEditMode,
  });

  useEffect(() => {
    if (promotion) {
      setCode(promotion.code);
      setDiscountType(promotion.discountType);
      setDiscountValue(promotion.discountValue.toString());
      setStartDate(new Date(promotion.startDate));
      setEndDate(new Date(promotion.endDate));
    }
  }, [promotion]);

  const createMutation = useMutation({
    mutationFn: (data: PromotionCreateRequest) =>
      PromotionAdminService.createPromotion(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-promotions'] });
      showSnackbar({
        message: 'Promoción creada correctamente',
        type: 'success',
      });
      router.back();
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al crear la promoción',
        type: 'error',
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: PromotionCreateRequest) =>
      PromotionAdminService.updatePromotion(promotionId!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-promotions'] });
      queryClient.invalidateQueries({ queryKey: ['promotion', promotionId] });
      showSnackbar({
        message: 'Promoción actualizada correctamente',
        type: 'success',
      });
      router.back();
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al actualizar la promoción',
        type: 'error',
      });
    },
  });

  const handleSubmit = () => {
    // Validaciones
    if (!code.trim()) {
      Alert.alert('Error', 'El código es obligatorio');
      return;
    }

    const value = parseFloat(discountValue);

    if (isNaN(value) || value <= 0) {
      Alert.alert('Error', 'El valor del descuento debe ser mayor a 0');
      return;
    }

    if (discountType === DiscountType.PERCENTAGE && value > 100) {
      Alert.alert('Error', 'El descuento porcentual no puede ser mayor a 100%');
      return;
    }

    if (endDate <= startDate) {
      Alert.alert('Error', 'La fecha de fin debe ser posterior a la fecha de inicio');
      return;
    }

    const promotionData: PromotionCreateRequest = {
      code: code.trim().toUpperCase(),
      discount_type: discountType,
      discount_value: value,
      start_date: startDate.toISOString(),
      end_date: endDate.toISOString(),
    };

    if (isEditMode) {
      updateMutation.mutate(promotionData);
    } else {
      createMutation.mutate(promotionData);
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  if (isEditMode && isPendingPromotion) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Editar Promoción"
            backRoute="/(admin)/promotions"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando promoción...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isEditMode && isErrorPromotion) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Editar Promoción"
            backRoute="/(admin)/promotions"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-brown-600 font-poppinsMedium text-base">
            Error al cargar promoción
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
            title={isEditMode ? 'Editar Promoción' : 'Nueva Promoción'}
            backRoute="/(admin)/promotions"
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
              Información de la Promoción
            </Text>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Código *
              </Text>
              <TextInput
                value={code}
                onChangeText={(text) => setCode(text.toUpperCase())}
                placeholder="Ej: VERANO2024"
                autoCapitalize="characters"
                className="bg-cream-100 rounded-2xl px-4 py-3 text-brown-800 font-poppinsMedium text-base"
                placeholderTextColor="#A89584"
              />
              <Text className="text-brown-500 font-poppinsRegular text-xs mt-1">
                El código se mostrará en mayúsculas
              </Text>
            </View>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Tipo de Descuento *
              </Text>
              <View className="flex-row space-x-3">
                <TouchableOpacity
                  onPress={() => setDiscountType(DiscountType.PERCENTAGE)}
                  className={`flex-1 rounded-2xl px-4 py-3 ${
                    discountType === DiscountType.PERCENTAGE
                      ? 'bg-brown-600'
                      : 'bg-cream-100'
                  }`}
                  activeOpacity={0.7}
                >
                  <Text
                    className={`text-center font-poppinsSemiBold text-base ${
                      discountType === DiscountType.PERCENTAGE
                        ? 'text-white'
                        : 'text-brown-800'
                    }`}
                  >
                    Porcentaje
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setDiscountType(DiscountType.FIXED_AMOUNT)}
                  className={`flex-1 rounded-2xl px-4 py-3 ${
                    discountType === DiscountType.FIXED_AMOUNT
                      ? 'bg-brown-600'
                      : 'bg-cream-100'
                  }`}
                  activeOpacity={0.7}
                >
                  <Text
                    className={`text-center font-poppinsSemiBold text-base ${
                      discountType === DiscountType.FIXED_AMOUNT
                        ? 'text-white'
                        : 'text-brown-800'
                    }`}
                  >
                    Monto Fijo
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Valor del Descuento *
              </Text>
              <View className="bg-cream-100 rounded-2xl px-4 py-3 flex-row items-center">
                {discountType === DiscountType.FIXED_AMOUNT && (
                  <Text className="text-brown-800 font-poppinsBold text-base mr-2">
                    $
                  </Text>
                )}
                <TextInput
                  value={discountValue}
                  onChangeText={setDiscountValue}
                  placeholder="0"
                  keyboardType="decimal-pad"
                  className="flex-1 text-brown-800 font-poppinsMedium text-base"
                  placeholderTextColor="#A89584"
                />
                {discountType === DiscountType.PERCENTAGE && (
                  <Text className="text-brown-800 font-poppinsBold text-base ml-2">
                    %
                  </Text>
                )}
              </View>
            </View>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Fecha de Inicio *
              </Text>
              <TouchableOpacity
                onPress={() => setShowStartPicker(true)}
                className="bg-cream-100 rounded-2xl px-4 py-3 flex-row items-center justify-between"
                activeOpacity={0.7}
              >
                <Text className="text-brown-800 font-poppinsMedium text-base">
                  {startDate.toLocaleDateString('es-MX', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </Text>
                <Ionicons name="calendar-outline" size={20} color="#5E483C" />
              </TouchableOpacity>
              {showStartPicker && (
                <DateTimePicker
                  value={startDate}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    setShowStartPicker(false);
                    if (selectedDate) {
                      setStartDate(selectedDate);
                    }
                  }}
                />
              )}
            </View>

            <View className="mb-4">
              <Text className="text-brown-800 font-poppinsSemiBold text-sm mb-2">
                Fecha de Fin *
              </Text>
              <TouchableOpacity
                onPress={() => setShowEndPicker(true)}
                className="bg-cream-100 rounded-2xl px-4 py-3 flex-row items-center justify-between"
                activeOpacity={0.7}
              >
                <Text className="text-brown-800 font-poppinsMedium text-base">
                  {endDate.toLocaleDateString('es-MX', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </Text>
                <Ionicons name="calendar-outline" size={20} color="#5E483C" />
              </TouchableOpacity>
              {showEndPicker && (
                <DateTimePicker
                  value={endDate}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    setShowEndPicker(false);
                    if (selectedDate) {
                      setEndDate(selectedDate);
                    }
                  }}
                />
              )}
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
                ? 'Actualizar Promoción'
                : 'Crear Promoción'
            }
            onPress={handleSubmit}
            disabled={isSubmitting}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

