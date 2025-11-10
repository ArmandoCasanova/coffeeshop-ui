import React, { useMemo } from 'react';
import { View, Text, KeyboardAvoidingView, Animated, Platform, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQueryClient } from '@tanstack/react-query';
import { CartItem } from '@/components/CartItem';
import { Icon } from '@/constants/images';
import { MainButton } from '@/components/MainButton';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { MultipleSelectionTabs } from '@/components/MultipleSelectionTabs';
import { useCart } from '@/context/CartContext';
import { PromotionModal } from '@/components/PromotionModal';
import { PROMOTION_SERVICE } from '@/services/promotionService';
import { Promotion, DiscountType } from '@/models/Promotion';
import { ORDER_SERVICE } from '@/services/orderService';
import { transformCartItemToOrderItem, PaymentType } from '@/models/Order';

export default function CompleteOrder() {
    const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
    const queryClient = useQueryClient();
    const [selectedPaymentMethod, setSelectedPaymentMethod] = React.useState('qr');
    const [showPromotionModal, setShowPromotionModal] = React.useState(false);
    const [appliedPromotion, setAppliedPromotion] = React.useState<Promotion | null>(null);
    const [isProcessing, setIsProcessing] = React.useState(false);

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

            const orderData = {
                paymentType: selectedPaymentMethod === 'qr' ? PaymentType.CASH : PaymentType.CARD,
                items: orderItems,
                promotion: promotionInfo,
            };

            const createdOrder = await ORDER_SERVICE.createOrder(orderData);

            queryClient.invalidateQueries({ queryKey: ['my-orders'] });

            clearCart();

            if (selectedPaymentMethod === 'qr') {
                Alert.alert(
                    'Orden Creada',
                    'Tu orden ha sido creada exitosamente. Por favor, dirígete a caja para completar tu pago.',
                    [
                        {
                            text: 'OK',
                            onPress: () => router.back(),
                        },
                    ]
                );
            } else {
                router.replace({
                    pathname: '/(mainpages)/order/payment',
                    params: { orderId: createdOrder.orderId, total: orderSummary.total },
                } as any);
            }
        } catch (error) {
            console.error('Error creating order:', error);
            Alert.alert(
                'Error',
                'No se pudo completar la orden. Por favor, intenta de nuevo.',
                [{ text: 'OK' }]
            );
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

        const points = 0;
        const total = Math.max(0, subtotal + addOns - promotionDiscount - points);

        return {
            subtotal,
            addOns,
            promotionDiscount,
            points,
            total,
        };
    }, [cartItems, appliedPromotion, getCartTotal]);

    if (cartItems.length === 0) {
        return (
            <KeyboardAvoidingView
                className="flex-1 bg-cream-100"
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <SafeAreaView className="flex-1">
                    <View className="pt-4">
                        <MainPagesHeader title={'Orden'} />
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

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-cream-100"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <SafeAreaView className="flex-1">
                <View className="pt-4">
                    <MainPagesHeader title={'Orden'} />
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
                                <Icon.QrExample width={110} height={110} />
                            </View>
                        )}
                        {selectedPaymentMethod === 'online' && (
                            <View className="flex-row items-center gap-8 p-5 bg-white rounded-xl shadow-sm">
                                <Text className="flex-1 text-brown-800 font-poppinsSemiBold text-sm">
                                    Serás redirigido a nuestra pasarela de pagos segura para completar tu compra con tarjeta de crédito o débito. Tu orden se preparará al confirmar el pago.
                                </Text>
                                <Icon.OnlinePayment width={110} height={110} />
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
                        <View className="flex-row justify-between mb-2">
                            <Text className="font-poppinsMedium text-brown-800">Puntos</Text>
                            <Text className="font-poppins text-brown-800">- ${orderSummary.points.toFixed(2)}</Text>
                        </View>
                        <View className="border-t border-brown-200 my-2" />
                        <View className="flex-row justify-between">
                            <Text className="font-poppinsBold text-brown-800">Total</Text>
                            <Text className="font-poppinsBold text-brown-800 text-lg">${orderSummary.total.toFixed(2)}</Text>
                        </View>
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
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}