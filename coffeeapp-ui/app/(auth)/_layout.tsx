import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="request-password-reset" options={{ headerShown: false }} />
    </Stack>
  );
}
