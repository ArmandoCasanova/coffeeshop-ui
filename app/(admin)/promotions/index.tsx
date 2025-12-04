import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { PromotionAdminService } from '@/services/promotionAdminService';
import { PromotionResponse } from '@/models/Admin';
import { useSnackbar } from '@/hooks/useSnackbar';
import { Ionicons } from '@expo/vector-icons';

export default function PromotionsListScreen() {
  const [searchTerm, setSearchTerm] = useState('');
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const { data: promotions, isPending, isError } = useQuery({
    queryKey: ['admin-promotions', searchTerm],
    queryFn: () => {
      if (searchTerm.trim()) {
        return PromotionAdminService.searchPromotions(searchTerm);
      }
      return PromotionAdminService.getAllPromotions();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => PromotionAdminService.deletePromotion(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-promotions'] });
      showSnackbar({
        message: 'Promoción eliminada correctamente',
        type: 'success',
      });
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al eliminar la promoción',
        type: 'error',
      });
    },
  });

  const handleDelete = (promotion: PromotionResponse) => {
    Alert.alert(
      'Confirmar eliminación',
      `¿Estás seguro de que deseas eliminar la promoción "${promotion.code}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => deleteMutation.mutate(promotion.promotionId),
        },
      ]
    );
  };

  const getPromotionStatus = (startDate: string, endDate: string) => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start) {
      return {
        label: 'Programada',
        color: 'bg-blue-100',
        textColor: 'text-blue-700',
      };
    } else if (now > end) {
      return {
        label: 'Expirada',
        color: 'bg-gray-200',
        textColor: 'text-gray-600',
      };
    } else {
      return {
        label: 'Activa',
        color: 'bg-green-100',
        textColor: 'text-green-700',
      };
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatDiscount = (type: string, value: number | string) => {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    if (type === 'percentage') {
      return `${numValue}% descuento`;
    }
    return `$${numValue.toFixed(2)} descuento`;
  };

  return (
    <SafeAreaView className="flex-1 bg-cream-100">
      <View className="pt-4">
        <MainPagesHeader
          title="Promociones"
          backRoute="/(admin)"
          backReplace={true}
        />
      </View>

      <View className="px-6 mt-4">
        <View className="bg-white rounded-2xl px-4 py-3 mb-4 flex-row items-center">
          <Ionicons name="search" size={20} color="#A89584" />
          <TextInput
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholder="Buscar por código..."
            className="flex-1 ml-3 text-brown-800 font-poppinsMedium text-base"
            placeholderTextColor="#A89584"
          />
        </View>

        <TouchableOpacity
          onPress={() => router.push('/(admin)/promotions/create' as any)}
          className="bg-brown-600 rounded-2xl py-4 items-center mb-4"
          activeOpacity={0.8}
        >
          <Text className="text-white font-poppinsBold text-base">
            + Nueva Promoción
          </Text>
        </TouchableOpacity>
      </View>

      {isPending ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando promociones...
          </Text>
        </View>
      ) : isError ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-brown-600 font-poppinsMedium text-base">
            Error al cargar promociones
          </Text>
        </View>
      ) : (
        <ScrollView
          className="flex-1 px-6"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          {promotions && promotions.length > 0 ? (
            promotions.map((promotion: PromotionResponse) => {
              const status = getPromotionStatus(
                promotion.startDate,
                promotion.endDate
              );
              return (
                <View
                  key={promotion.promotionId}
                  className="bg-white rounded-3xl p-5 mb-4 shadow-sm"
                >
                  <View className="flex-row justify-between items-start mb-3 flex-wrap">
                    <View className="flex-1 mr-2 flex-shrink">
                      <Text 
                        className="text-brown-800 font-poppinsBold"
                        style={{ fontSize: 17, flexWrap: 'wrap' }}
                        numberOfLines={2}
                      >
                        {promotion.code}
                      </Text>
                      <View className={`${status.color} rounded-full px-3 py-1 mt-2 self-start`}>
                        <Text className={`${status.textColor} font-poppinsSemiBold text-xs`}>
                          {status.label}
                        </Text>
                      </View>
                    </View>
                    <View className="flex-row space-x-2">
                      <TouchableOpacity
                        onPress={() =>
                          router.push(`/(admin)/promotions/edit/${promotion.promotionId}` as any)
                        }
                        className="bg-brown-100 rounded-xl p-2"
                        activeOpacity={0.7}
                      >
                        <Ionicons name="pencil" size={18} color="#5E483C" />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => handleDelete(promotion)}
                        className="bg-red-100 rounded-xl p-2"
                        activeOpacity={0.7}
                      >
                        <Ionicons name="trash" size={18} color="#DC2626" />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View className="bg-cream-50 rounded-2xl p-3 mb-3">
                    <Text 
                      className="text-brown-700 font-poppinsBold text-center"
                      style={{ fontSize: 20, flexWrap: 'wrap' }}
                      numberOfLines={2}
                      adjustsFontSizeToFit
                    >
                      {formatDiscount(promotion.discountType, promotion.discountValue)}
                    </Text>
                  </View>

                  <View className="border-t border-brown-100 pt-3">
                    <View className="flex-row justify-between mb-2 flex-wrap">
                      <Text className="text-brown-600 font-poppinsMedium text-sm">
                        Inicio:
                      </Text>
                      <Text className="text-brown-800 font-poppinsSemiBold text-sm">
                        {formatDate(promotion.startDate)}
                      </Text>
                    </View>
                    <View className="flex-row justify-between flex-wrap">
                      <Text className="text-brown-600 font-poppinsMedium text-sm">
                        Fin:
                      </Text>
                      <Text className="text-brown-800 font-poppinsSemiBold text-sm">
                        {formatDate(promotion.endDate)}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })
          ) : (
            <View className="items-center justify-center py-20">
              <Ionicons name="pricetag-outline" size={80} color="#D4C4B0" />
              <Text className="text-brown-500 font-poppinsMedium text-base mt-4">
                {searchTerm ? 'No se encontraron promociones' : 'No hay promociones'}
              </Text>
              <Text className="text-brown-400 font-poppinsRegular text-sm mt-1">
                {searchTerm
                  ? 'Intenta con otro término de búsqueda'
                  : 'Crea tu primera promoción'}
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

