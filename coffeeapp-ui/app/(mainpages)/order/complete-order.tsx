import React from 'react';
import { View, Text, KeyboardAvoidingView, Animated, Platform } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartItem } from '@/components/CartItem';
import { IMAGES, Icon } from '@/constants/images';
import { MainButton } from '@/components/MainButton';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { MultipleSelectionTabs } from '@/components/MultipleSelectionTabs';

export default function CompleteOrder() {
    const [cartItems, setCartItems] = React.useState([
        {
            id: 1,
            name: 'Cappuchino',
            specifications: 'Sin especificaciones',
            price: 50.1,
            image: IMAGES.COFFEE_PRODUCT,
            quantity: 2,
        },
        {
            id: 2,
            name: 'Cappuchino',
            specifications: 'Sin especificaciones',
            price: 50.1,
            image: IMAGES.COFFEE_PRODUCT,
            quantity: 2,
        },
        {
            id: 3,
            name: 'Cappuchino',
            specifications: 'Sin especificaciones',
            price: 50.1,
            image: IMAGES.COFFEE_PRODUCT,
            quantity: 2,
        },
    ]);

    const [selectedPaymentMethod, setSelectedPaymentMethod] = React.useState('qr');

    const paymentOptions = [
        { label: 'Pagar con QR', value: 'qr' },
        { label: 'Pago En Línea', value: 'online' }
    ];

    const handlePaymentSelection = (value: string) => {
        setSelectedPaymentMethod(value);
    };

    const handleQuantityChange = (id: number, quantity: number) => {
        setCartItems(items =>
            items.map(item => (item.id === id ? { ...item, quantity } : item))
        );
    };

    const handleRemove = (id: number) => {
        setCartItems(items => items.filter(item => item.id !== id));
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
    }, []);

    const orderSummary = React.useMemo(() => {
        const subtotal = cartItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        );

        const addOns = 20.0;
        const promotions = 30.0;
        const points = 50.0;

        const total = subtotal + addOns - promotions - points;

        return {
            subtotal,
            addOns,
            promotions,
            points,
            total,
        };
    }, [cartItems]);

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
                            {cartItems.map(item => (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                    onQuantityChange={q => handleQuantityChange(item.id, q)}
                                    onRemove={() => handleRemove(item.id)}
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

                    <View className="p-5 bg-white rounded-3xl shadow-sm flex-row items-center justify-between mb-5">
                        <View className="flex-row items-center gap-2">
                            <Icon.PercentDiscount width={25} height={25} />
                            <Text className="font-poppinsSemiBold text-sm text-brown-600">No hay promociones aplicadas</Text>
                        </View>
                        <Icon.ArrowRight width={25} height={25} />
                    </View>
                    
                    <View className="mb-5">
                        <Text className="font-poppinsBold text-brown-800 mb-2">Resumen de la Orden</Text>
                        <View className="flex-row justify-between mb-2"><Text className="font-poppinsMedium text-brown-800">Subtotal</Text><Text className="font-poppinsSemiBold text-brown-800">${orderSummary.subtotal.toFixed(2)}</Text></View>
                        <View className="flex-row justify-between mb-2"><Text className="font-poppinsMedium text-brown-800">Complementos</Text><Text className="font-poppinsSemiBold text-brown-800">${orderSummary.addOns.toFixed(2)}</Text></View>
                        <View className="flex-row justify-between mb-2"><Text className="font-poppinsMedium text-brown-800">Promociones</Text><Text className="font-poppins text-brown-800">- ${orderSummary.promotions.toFixed(2)}</Text></View>
                        <View className="flex-row justify-between mb-2"><Text className="font-poppinsMedium text-brown-800">Puntos</Text><Text className="font-poppins text-brown-800">- ${orderSummary.points.toFixed(2)}</Text></View>
                        <View className="flex-row justify-between"><Text className="font-poppinsBold text-brown-800">Total</Text><Text className="font-poppinsSemiBold text-brown-800">${orderSummary.total.toFixed(2)}</Text></View>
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
                            mainText="Completar orden"
                            onPress={() =>
                                router.push("/(auth)/welcome")
                            }
                        />
                    </View>
                </View>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}