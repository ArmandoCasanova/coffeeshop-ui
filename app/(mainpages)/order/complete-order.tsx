import React, { useMemo } from 'react';
import { View, Text, KeyboardAvoidingView, Animated, Platform, TouchableOpacity, Alert, Modal } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQueryClient } from '@tanstack/react-query';
import { CartItem } from '@/components/CartItem';
import { Icon } from '@/constants/images';
import { MainButton } from '@/components/MainButton';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { MultipleSelectionTabs } from '@/components/MultipleSelectionTabs';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthProvider';
import { PromotionModal } from '@/components/PromotionModal';
import { PROMOTION_SERVICE } from '@/services/promotionService';
import { Promotion, DiscountType } from '@/models/Promotion';
import { ORDER_SERVICE } from '@/services/orderService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { transformCartItemToOrderItem, PaymentType } from '@/models/Order';
import { usePointsConfig } from '@/hooks/usePoints';
import { POINTS_SERVICE } from '@/services/pointsService';
import { USERS_SERVICE } from '@/services/users';

export default function CompleteOrder() {
    const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
    const { user, updateUser } = useAuth();
    const queryClient = useQueryClient();
    const [selectedPaymentMethod, setSelectedPaymentMethod] = React.useState('qr');
    const [showPromotionModal, setShowPromotionModal] = React.useState(false);
    const [appliedPromotion, setAppliedPromotion] = React.useState<Promotion | null>(null);
    const [isProcessing, setIsProcessing] = React.useState(false);
    const [usePoints, setUsePoints] = React.useState(false);
    const { data: pointsConfig } = usePointsConfig();
    const [showOrderCompletedModal, setShowOrderCompletedModal] = React.useState(false);
    const [createdOrderInfo, setCreatedOrderInfo] = React.useState<{ orderId: string; total: number } | null>(null);

    const paymentOptions = [
        { label: 'Pagar con QR', value: 'qr' },
        { label: 'Pago En Línea', value: 'online' }
    ];

    const handlePaymentSelection = (value: string) => {
        setSelectedPaymentMethod(value);
    };

    const handleQuantityChange = (index: number, quantity: number) => {
        updateQuantity(index, quantity);
    };

    const handleRemove = (index: number) => {
        removeFromCart(index);
    };

    const handleApplyPromotion = async (code: string) => {
        try {
            const result = await PROMOTION_SERVICE.validatePromotionCode(code);
            
            if (result.valid && result.promotion) {
                setAppliedPromotion(result.promotion);
                return { valid: true };
            }
            return { valid: false, message: result.message };
        } catch {
            return { valid: false, message: 'Error al validar la promoción' };
        }
    };

    const handleRemovePromotion = () => {
        setAppliedPromotion(null);
    };

    const handleCompleteOrder = async () => {
        if (isProcessing) return;

        setIsProcessing(true);
        try {
            const orderItems = cartItems.map(item => transformCartItemToOrderItem(item));

            const promotionInfo = appliedPromotion ? {
                promotionId: appliedPromotion.promotionId,
                code: appliedPromotion.code,
                discount: orderSummary.promotionDiscount,
            } : undefined;

            const pointsUsedAmount = usePoints ? orderSummary.pointsToUse : 0;
            const totalAfterPoints = orderSummary.total;
            const paidWithPointsOnly = totalAfterPoints === 0 && pointsUsedAmount > 0;

            if (selectedPaymentMethod === 'online' && totalAfterPoints > 0) {
                const orderData = {
                    paymentType: PaymentType.CARD,
                    items: orderItems,
                    promotion: promotionInfo,
                    pointsUsed: pointsUsedAmount,
                };

                await AsyncStorage.setItem('pendingOrderData', JSON.stringify({ orderData, total: totalAfterPoints }));

                router.replace(`/(mainpages)/order/payment?total=${totalAfterPoints}&from=complete-order`);
                return;
            }

            const orderData = {
                paymentType: selectedPaymentMethod === 'qr' ? PaymentType.CASH : PaymentType.CARD,
                items: orderItems,
                promotion: promotionInfo,
                pointsUsed: pointsUsedAmount,
            };

            const createdOrder = await ORDER_SERVICE.createOrder(orderData);

            if (paidWithPointsOnly) {
                await ORDER_SERVICE.confirmPayment(createdOrder.orderId);
            }

            if (user?.userId) {
                const updatedPoints = await USERS_SERVICE.getUserPoints(user.userId);
                await updateUser({ points: updatedPoints.points });
            }

            queryClient.invalidateQueries({ queryKey: ['my-orders'] });

            setCreatedOrderInfo({ orderId: createdOrder.orderId, total: totalAfterPoints });

            clearCart();
            setUsePoints(false);

            setShowOrderCompletedModal(true);
        } catch (error: any) {
            console.error('Error creating order:', error);
            const errorMessage = error?.response?.data?.detail || 'No se pudo completar la orden. Por favor, intenta de nuevo.';
            Alert.alert('Error', errorMessage, [{ text: 'OK' }]);
        } finally {
            setIsProcessing(false);
        }
    };

    const fadeAnim = React.useRef(new Animated.Value(0)).current;
    const translateY = React.useRef(new Animated.Value(20)).current;

    React.useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }, [fadeAnim, translateY]);

    const orderSummary = useMemo(() => {
        const subtotal = getCartTotal();
        
        const addOns = cartItems.reduce((total, item) => {
            const customizationCost = item.customizations.reduce(
                (sum, custom) => sum + custom.extra_cost_at_purchase,
                0
            );
            return total + (customizationCost * item.quantity);
        }, 0);

        let promotionDiscount = 0;
        if (appliedPromotion) {
            const totalBeforeDiscount = subtotal + addOns;
            
            if (appliedPromotion.discountType === DiscountType.PERCENTAGE) {
                promotionDiscount = (totalBeforeDiscount * appliedPromotion.discountValue) / 100;
            } else if (appliedPromotion.discountType === DiscountType.FIXED_AMOUNT) {
                promotionDiscount = appliedPromotion.discountValue;
            }
        }

        const userPoints = user?.points || 0;
        const totalBeforePoints = Math.max(0, subtotal + addOns - promotionDiscount);
        const pointsToUse = usePoints ? Math.min(userPoints, totalBeforePoints) : 0;
        const total = Math.max(0, totalBeforePoints - pointsToUse);

        const conversionPercentage = pointsConfig?.conversionPercentage || 1;
        const pointsToEarn = total > 0 && !usePoints
            ? POINTS_SERVICE.calculatePointsEarned(totalBeforePoints, conversionPercentage)
            : 0;

        return {
            subtotal,
            addOns,
            promotionDiscount,
            pointsToUse,
            pointsToEarn,
            total,
        };
    }, [cartItems, appliedPromotion, getCartTotal, usePoints, user?.points, pointsConfig]);

    if (cartItems.length === 0 && !showOrderCompletedModal) {
        return (
            <KeyboardAvoidingView
                className="flex-1 bg-cream-100"
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <SafeAreaView className="flex-1">
                    <View className="pt-4">
                        <MainPagesHeader title={'Orden'} backRoute={'/(mainpages)/orders'} backReplace={true} />
                    </View>
                    <View className="flex-1 justify-center items-center px-8">
                        <Text className="text-brown-800 font-poppinsBold text-xl text-center mb-4">
                            Tu carrito está vacío
                        </Text>
                        <Text className="text-brown-600 font-poppinsMedium text-center mb-6">
                            Agrega productos para completar tu orden
                        </Text>
                        <MainButton
                            mainText="Ir a explorar"
                            onPress={() => router.back()}
                        />
                    </View>
                </SafeAreaView>
            </KeyboardAvoidingView>
        );
    }

    const renderOrderCompletedModal = () => (
        <Modal
            animationType="fade"
            transparent={true}
            visible={showOrderCompletedModal}
            onRequestClose={() => setShowOrderCompletedModal(false)}
        >
            <View className="flex-1 justify-center items-center bg-black/50">
                <View className="bg-white rounded-3xl p-6 mx-6 w-11/12 max-w-md">
                    <View className="items-center mb-6">
                        <Text className="text-brown-800 font-poppinsBold text-2xl text-center">¡Orden completada!</Text>
                        <Text className="text-brown-600 font-poppinsMedium text-center mt-2">
                            {createdOrderInfo && createdOrderInfo.total === 0 
                                ? "Tu orden fue pagada completamente con puntos. Muestra tu QR en caja para recogerla."
                                : "Muestra tu QR en caja para que preparen tu orden"}
                        </Text>
                    </View>

                    <View className="items-center mb-6">
                        <Icon.QrExample width={140} height={140} fill="#5E483C" />
                    </View>

                    <TouchableOpacity
                        onPress={() => {
                            if (!createdOrderInfo) return;

                            if (createdOrderInfo.total === 0) {
                                setShowOrderCompletedModal(false);
                                router.replace('/(mainpages)/wallet');
                                return;
                            }

                            setShowOrderCompletedModal(false);
                            router.replace(`/(mainpages)/order/payment?orderId=${createdOrderInfo.orderId}&total=${createdOrderInfo.total}&from=complete-order`);
                        }}
                        className="bg-brown-600 rounded-2xl p-4 mb-3 flex-row items-center justify-center"
                        activeOpacity={0.8}
                    >
                        <Text className="text-white font-poppinsBold text-base">Ir a QR</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => {
                            setShowOrderCompletedModal(false);
                            router.replace('/(mainpages)/orders');
                        }}
                        className="border-2 border-gray-400 rounded-2xl p-4"
                        activeOpacity={0.8}
                    >
                        <Text className="text-gray-600 font-poppinsBold text-base text-center">Cerrar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );

    if (cartItems.length === 0 && showOrderCompletedModal) {
        return (
            <View className="flex-1 bg-cream-100">
                {renderOrderCompletedModal()}
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-cream-100"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <SafeAreaView className="flex-1">
                <View className="pt-4">
                    <MainPagesHeader title={'Orden'} backRoute={'/(mainpages)/orders'} backReplace={true} />
                </View>

                <Animated.ScrollView
                    contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}
                    keyboardShouldPersistTaps="handled"
                    className="flex-1 mt-4 mx-4"
                    showsVerticalScrollIndicator={false}
                    style={{
                        opacity: fadeAnim,
                        transform: [{ translateY }],
                    }}
                >
                    <View className="rounded-3xl mb-6">
                        <View style={{ width: '100%', paddingHorizontal: 0, marginTop: 0 }}>
                            {cartItems.map((item, index) => (
                                <CartItem
                                    key={`${item.product_id}-${index}`}
                                    item={{
                                        name: item.product_name,
                                        specifications: item.customizations
                                            .map(c => c.option_name)
                                            .join(', ') || 'Sin personalizaciones',
                                        price: item.price_at_purchase,
                                        image: { uri: item.product_image },
                                        quantity: item.quantity,
                                    }}
                                    onQuantityChange={q => handleQuantityChange(index, q)}
                                    onRemove={() => handleRemove(index)}
                                />
                            ))}
                        </View>
                    </View>

                    <View className="mb-4">
                        <MultipleSelectionTabs
                            options={paymentOptions}
                            onSelectionChange={handlePaymentSelection}
                        />
                        {selectedPaymentMethod === 'qr' && (
                            <View className="flex-row items-center gap-8 p-5 bg-white rounded-xl shadow-sm">
                                <Text className="flex-1 text-brown-800 font-poppinsSemiBold text-sm">
                                    Al elegir esta opción, tendrás que ir a caja y presentar tu QR, ahí pagarás con el método que desees y te prepararán tu orden.
                                </Text>
                                <Icon.QrExample width={110} height={110} fill={selectedPaymentMethod === 'qr' ? '#5E483C' : '#BDBDBD'} />
                            </View>
                        )}
                        {selectedPaymentMethod === 'online' && (
                            <View className="flex-row items-center gap-8 p-5 bg-white rounded-xl shadow-sm">
                                <Text className="flex-1 text-brown-800 font-poppinsSemiBold text-sm">
                                    Serás redirigido a nuestra pasarela de pagos segura para completar tu compra con tarjeta de crédito o débito. Tu orden se preparará al confirmar el pago.
                                </Text>
                                <Icon.OnlinePayment width={110} height={110} fill={selectedPaymentMethod === 'online' ? '#5E483C' : '#BDBDBD'} />
                            </View>
                        )}
                    </View>

                    <TouchableOpacity 
                        className="p-5 bg-white rounded-3xl shadow-sm flex-row items-center justify-between mb-5"
                        onPress={() => setShowPromotionModal(true)}
                    >
                        <View className="flex-row items-center gap-2 flex-1">
                            <Icon.PercentDiscount width={25} height={25} />
                            {appliedPromotion ? (
                                <View className="flex-1">
                                    <Text className="font-poppinsSemiBold text-sm text-green-600">
                                        {appliedPromotion.code} aplicada
                                    </Text>
                                    <Text className="font-poppinsMedium text-xs text-brown-600">
                                        -{orderSummary.promotionDiscount.toFixed(2)} MXN
                                    </Text>
                                </View>
                            ) : (
                                <Text className="font-poppinsSemiBold text-sm text-brown-600">
                                    No hay promociones aplicadas
                                </Text>
                            )}
                        </View>
                        <View className="flex-row items-center gap-2">
                            {appliedPromotion && (
                                <TouchableOpacity onPress={handleRemovePromotion}>
                                    <Text className="text-red-500 font-poppinsMedium text-xs">Quitar</Text>
                                </TouchableOpacity>
                            )}
                            <Icon.ArrowRight width={25} height={25} />
                        </View>
                    </TouchableOpacity>
                    
                    {user && (user.points ?? 0) > 0 && (
                        <TouchableOpacity 
                            className={`p-5 bg-white rounded-3xl shadow-sm mb-5 ${usePoints ? 'border-2 border-brown-600' : ''}`}
                            onPress={() => setUsePoints(!usePoints)}
                        >
                            <View className="flex-row items-center justify-between">
                                <View className="flex-row items-center gap-3 flex-1">
                                    <View className={`w-6 h-6 rounded-md border-2 ${usePoints ? 'bg-brown-600 border-brown-600' : 'border-brown-300'} items-center justify-center`}>
                                        {usePoints && <Text className="text-white font-bold">✓</Text>}
                                    </View>
                                    <View className="flex-1">
                                        <Text className="font-poppinsSemiBold text-sm text-brown-800">
                                            Usar puntos disponibles
                                        </Text>
                                        <Text className="font-poppinsMedium text-xs text-brown-600">
                                            Tienes {Math.round(user.points ?? 0)} puntos
                                        </Text>
                                    </View>
                                </View>
                                {usePoints && (
                                    <View className="bg-green-100 px-3 py-1 rounded-full">
                                        <Text className="font-poppinsSemiBold text-xs text-green-600">
                                            -{Math.round(orderSummary.pointsToUse)} pts
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </TouchableOpacity>
                    )}
                    
                    <View className="mb-5">
                        <Text className="font-poppinsBold text-brown-800 mb-2">Resumen de la Orden</Text>
                        <View className="flex-row justify-between mb-2">
                            <Text className="font-poppinsMedium text-brown-800">Subtotal</Text>
                            <Text className="font-poppinsSemiBold text-brown-800">${orderSummary.subtotal.toFixed(2)}</Text>
                        </View>
                        <View className="flex-row justify-between mb-2">
                            <Text className="font-poppinsMedium text-brown-800">Complementos</Text>
                            <Text className="font-poppinsSemiBold text-brown-800">${orderSummary.addOns.toFixed(2)}</Text>
                        </View>
                        {orderSummary.promotionDiscount > 0 && (
                            <View className="flex-row justify-between mb-2">
                                <Text className="font-poppinsMedium text-brown-800">Promociones</Text>
                                <Text className="font-poppins text-green-600">- ${orderSummary.promotionDiscount.toFixed(2)}</Text>
                            </View>
                        )}
                        {orderSummary.pointsToUse > 0 && (
                            <View className="flex-row justify-between mb-2">
                                <Text className="font-poppinsMedium text-brown-800">Puntos</Text>
                                <Text className="font-poppins text-green-600">- ${orderSummary.pointsToUse.toFixed(2)}</Text>
                            </View>
                        )}
                        <View className="border-t border-brown-200 my-2" />
                        <View className="flex-row justify-between mb-2">
                            <Text className="font-poppinsBold text-brown-800">Total</Text>
                            <Text className="font-poppinsBold text-brown-800 text-lg">${orderSummary.total.toFixed(2)}</Text>
                        </View>
                        {orderSummary.pointsToEarn > 0 && (
                            <View className="flex-row justify-between mt-2 bg-cream-100 p-2 rounded-lg">
                                <Text className="font-poppinsMedium text-xs text-brown-600">Ganarás</Text>
                                <Text className="font-poppinsSemiBold text-xs text-brown-800">+{Math.round(orderSummary.pointsToEarn)} puntos</Text>
                            </View>
                        )}
                    </View>
                </Animated.ScrollView>

                <View className="absolute bottom-0 left-0 right-0 bg-white p-4 rounded-t-3xl shadow-lg">
                    <View className="flex-row items-center justify-between">
                        <View className="flex-row items-baseline">
                            <Text className="font-poppinsMedium text-base text-brown-800">
                                Total:
                            </Text>
                            <Text className="font-poppinsSemiBold text-base text-brown-800 ml-2">
                                ${orderSummary.total.toFixed(2)}
                            </Text>
                        </View>
                        <View className="rounded-full bg-cream-100 px-4 py-1">
                            <Text className="font-poppinsMedium text-xs text-gray-600">
                                {selectedPaymentMethod === 'qr' ? 'QR' : 'En Línea'}
                            </Text>
                        </View>
                    </View>

                    <View className="mt-4">
                        <MainButton
                            mainText={isProcessing ? "Procesando..." : "Completar orden"}
                            onPress={handleCompleteOrder}
                            disabled={isProcessing}
                        />
                    </View>
                </View>

                <PromotionModal
                    visible={showPromotionModal}
                    onClose={() => setShowPromotionModal(false)}
                    onApply={handleApplyPromotion}
                />

                {renderOrderCompletedModal()}
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}