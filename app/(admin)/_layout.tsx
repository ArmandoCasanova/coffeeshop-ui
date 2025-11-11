import { Stack } from 'expo-router';

export default function AdminLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#FFF8F0' },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="products/index" />
      <Stack.Screen name="products/create" />
      <Stack.Screen name="products/edit/[id]" />
      <Stack.Screen name="categories/index" />
      <Stack.Screen name="categories/create" />
      <Stack.Screen name="categories/edit/[id]" />
      <Stack.Screen name="ingredients/index" />
      <Stack.Screen name="ingredients/create" />
      <Stack.Screen name="ingredients/edit/[id]" />
      <Stack.Screen name="promotions/index" />
      <Stack.Screen name="promotions/create" />
      <Stack.Screen name="promotions/edit/[id]" />
    </Stack>
  );
}
