import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from '@/components/BackButton/BackButton';
import { MultipleSelectionTabs } from '@/components/MultipleSelectionTabs';
import { CartItem } from '@/components/CartItem';
import { IMAGES } from '@/constants/images';

export default function OrderCustomizeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const paymentOptions = [
    { label: 'Pagar con QR', value: 'qr' },
    { label: 'Pago En Línea', value: 'online' }
  ];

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

  const handlePaymentSelection = (value: string) => {
    console.log('Selected payment method:', value);
  };

  const handleQuantityChange = (id: number, quantity: number) => {
    setCartItems(items => items.map(item => item.id === id ? { ...item, quantity } : item));
    console.log('Cantidad:', quantity);
  };

  const handleRemove = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
    console.log('Eliminar', id);
  };

  return (
    <SafeAreaView className="flex-1 bg-cream-100" edges={['top', 'left', 'right']}>
      <View style={{ position: 'absolute', top: insets.top + 8, left: 16, zIndex: 100 }} pointerEvents="box-none">
  <BackButton color="white" onPress={() => router.replace('/home')} />
      </View>
      <View className="flex-1 justify-center items-center">
        <Text className="text-2xl font-bold text-black">Personalización de Pedido</Text>
        <View style={{ paddingHorizontal: 20, width: '100%', marginTop: 20 }}>
          <MultipleSelectionTabs
            options={paymentOptions}
            onSelectionChange={handlePaymentSelection}
          />
        </View>
        <View style={{ width: '100%', paddingHorizontal: 20, marginTop: 32 }}>
          {cartItems.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onQuantityChange={(q: number) => handleQuantityChange(item.id, q)}
              onRemove={() => handleRemove(item.id)}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}
